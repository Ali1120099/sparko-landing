#!/usr/bin/env python3
"""
Figma Batch Image Downloader — ONE API call for ALL images.

How it differentiates 200+ images:
1. Every Figma node has a NAME (e.g. "K14.jpg 1", "Z4.jpg 1", "Majed pic 1")
2. Every node has a PARENT context (e.g. "Slide 1", "ما هي تجربة واحدة")
3. We combine parent_context + node_name + dimensions for a unique filename
4. We save a manifest JSON that maps node_id → filename → usage context

Usage:
  python3 scripts/figma-batch-download.py <TOKEN>

The TOKEN is a Figma personal access token (fresh/valid).
"""

import os
import sys
import json
import urllib.request
from pathlib import Path

FILE_KEY = 'a4c1IOyyyZpRlHc7JFYcl2'
CACHE_PATH = '/home/z/my-project/figma-cache/raw-figma.json'
OUTPUT_DIR = '/home/z/my-project/public'

# ─── Scan entire Figma JSON for ALL image nodes ───────────────────────────

def scan_image_nodes(data):
    doc = data['document']

    def walk(node, page_name='', depth=0, parent_names=[]):
        results = []
        name = node.get('name', '')
        nid = node.get('id', '')
        bbox = node.get('absoluteBoundingBox', {})
        w = round(bbox.get('width', 0), 1)
        h = round(bbox.get('height', 0), 1)

        # Detect page-level context from top-level frames
        current_page = page_name
        if depth == 1:
            current_page = name
        elif depth == 0:
            current_page = 'root'

        # Track parent chain for context (keep last 3 meaningful parents)
        current_parents = parent_names[-3:] if len(parent_names) > 3 else parent_names

        fills = node.get('fills', [])
        for f in fills:
            if f.get('type') == 'IMAGE':
                results.append({
                    'node_id': nid,
                    'node_name': name,
                    'page': current_page,
                    'parent_chain': '/'.join(current_parents),
                    'width': w,
                    'height': h,
                })

        for child in node.get('children', []):
            results.extend(walk(
                child, current_page, depth + 1,
                parent_names + [name]
            ))

        return results

    return walk(doc)


# ─── Build SMART unique filenames ─────────────────────────────────────────

def build_smart_filename(img):
    """
    Generate a unique, descriptive filename.
    Strategy: page-context + node-name + node-id-safe-suffix
    Example: slide-1-K14-266_2044.png
    """
    page = img['page']
    node_name = img['node_name']
    nid = img['node_id']
    w = int(img['width'])
    h = int(img['height'])

    # 1. Determine PAGE prefix
    prefix = ''
    if page.startswith('Slide'):
        prefix = f'slide-{page.replace("Slide ", "").strip()}'
    elif 'تجربة' in page or 'تجارب' in page:
        prefix = 'modal1'
    elif 'محلية' in page or 'أثر عالمي' in page or 'من تجربة' in page:
        prefix = 'modal2'
    elif 'Landing' in page:
        prefix = 'landing'
    elif 'App' in page or 'Android' in page:
        prefix = 'app'
    elif 'الشروط' in page or 'سياسة' in page:
        prefix = 'legal'
    elif 'Note' in page:
        prefix = 'dev-note'
    else:
        prefix = 'figma'

    # 2. Clean NODE NAME (remove ".jpg 1", ".png 1" suffixes)
    clean_name = node_name
    for suffix in ('.jpg 1', '.png 1', '.jpeg 1', '.jpg', '.png', '.jpeg'):
        clean_name = clean_name.replace(suffix, '')
    clean_name = clean_name.strip()

    # 3. If name is generic (Rectangle, image, Frame, etc.), use parent + dims
    generic_names = ('Rectangle', 'image', 'Frame', 'Vector', 'Group', 'Clip path group', '')
    if clean_name in generic_names:
        # Use parent chain snippet + dimensions
        parent_short = img['parent_chain'].split('/')[-1][:30] if img['parent_chain'] else 'unknown'
        parent_short = parent_short.replace(' ', '-').replace('"', '').replace("'", '')
        clean_name = f'{parent_short}-{w}x{h}'

    # 4. Build filename with node_id suffix for guaranteed uniqueness
    safe_nid = nid.replace(':', '_').replace(';', '_').replace('I', 'i')
    # Only add nid suffix if name might collide
    if clean_name in generic_names or len(clean_name) < 3:
        filename = f'{prefix}-{clean_name}-{safe_nid}.png'
    else:
        filename = f'{prefix}-{clean_name}.png'

    # 5. Make filesystem-safe
    filename = filename.lower()
    filename = filename.replace(' ', '-').replace('"', '').replace("'", '')
    filename = filename.replace('/', '-').replace('\\', '-')
    while '--' in filename:
        filename = filename.replace('--', '-')
    # Remove any remaining unsafe chars
    filename = ''.join(c for c in filename if c.isalnum() or c in '-._')

    return filename


def build_mapping(all_images):
    """Deduplicate by node_id and build filename mapping."""
    # Deduplicate by node_id
    by_nid = {}
    for img in all_images:
        nid = img['node_id']
        if nid not in by_nid:
            by_nid[nid] = img
        else:
            # Prefer the one with more descriptive name
            existing = by_nid[nid]
            generic = ('Rectangle', 'image', 'Frame')
            if img['node_name'] not in generic and existing['node_name'] in generic:
                by_nid[nid] = img

    # Build filenames, ensuring uniqueness
    filename_map = {}
    used = {}

    for nid, img in by_nid.items():
        filename = build_smart_filename(img)

        # If filename already used, add node_id suffix
        if filename in used:
            safe_nid = nid.replace(':', '_').replace(';', '_').replace('I', 'i')
            base = filename.replace('.png', '')
            filename = f'{base}-nid-{safe_nid}.png'

        used[filename] = True
        filename_map[nid] = filename

    return filename_map, by_nid


# ─── ONE Batch API Call ────────────────────────────────────────────────────

def batch_download(node_ids, filename_map, by_nid, token, output_dir, scale=2):
    """Make ONE Figma API call with all node IDs, download all images."""
    ids_string = ','.join(node_ids)
    url = f'https://api.figma.com/v1/images/{FILE_KEY}?ids={ids_string}&format=png&scale={scale}'

    print(f'\n🚀 Making ONE batch API call for {len(node_ids)} images...')
    print(f'   Rate limit cost: 1 request (instead of {len(node_ids)})')
    print()

    req = urllib.request.Request(url)
    req.add_header('X-Figma-Token', token)

    try:
        with urllib.request.urlopen(req, timeout=120) as response:
            result = json.loads(response.read().decode('utf-8'))
            images = result.get('images', {})

            print(f'✅ API returned {len(images)} image URLs')
            print()

            success = 0
            failed = 0
            skipped = 0

            for nid, image_url in images.items():
                filename = filename_map.get(nid, f'unknown-{nid.replace(":","_")}.png')
                filepath = os.path.join(output_dir, filename)

                # Skip if already downloaded
                if os.path.exists(filepath) and os.path.getsize(filepath) > 1000:
                    size_kb = os.path.getsize(filepath) / 1024
                    print(f'  ⏭️  {filename} (exists, {size_kb:.1f} KB)')
                    skipped += 1
                    continue

                if not image_url:
                    print(f'  ❌ No URL for {nid}')
                    failed += 1
                    continue

                try:
                    img_req = urllib.request.Request(image_url)
                    with urllib.request.urlopen(img_req, timeout=30) as img_resp:
                        img_data = img_resp.read()
                        with open(filepath, 'wb') as f:
                            f.write(img_data)
                        size_kb = len(img_data) / 1024
                        img_info = by_nid.get(nid, {})
                        desc = img_info.get('node_name', nid)
                        print(f'  ✅ {filename} ({size_kb:.1f} KB) — {desc}')
                        success += 1
                except Exception as e:
                    print(f'  ❌ Error downloading {nid}: {e}')
                    failed += 1

            print()
            print('=' * 50)
            print(f'Download Summary:')
            print(f'  ✅ Downloaded: {success}')
            print(f'  ⏭️  Skipped (already exist): {skipped}')
            print(f'  ❌ Failed: {failed}')
            print(f'  📊 Total: {len(images)}')
            print('=' * 50)
            return True

    except urllib.error.HTTPError as e:
        body = e.read().decode()
        print(f'\n❌ API Error {e.code}: {body[:300]}')
        print('\n💡 The Figma token is expired or invalid.')
        print('   Run: python3 scripts/figma-batch-download.py <NEW_TOKEN>')
        return False
    except Exception as e:
        print(f'\n❌ Error: {e}')
        return False


# ─── Save Manifest ────────────────────────────────────────────────────────

def save_manifest(filename_map, by_nid, output_dir):
    """Save a JSON manifest for easy reference."""
    manifest = {}
    for nid, filename in filename_map.items():
        img = by_nid.get(nid, {})
        manifest[nid] = {
            'filename': filename,
            'node_name': img.get('node_name', ''),
            'page': img.get('page', ''),
            'parent_chain': img.get('parent_chain', ''),
            'width': img.get('width', 0),
            'height': img.get('height', 0),
            'src_path': f'/{filename}',
        }

    path = os.path.join(output_dir, 'figma-image-manifest.json')
    with open(path, 'w') as f:
        json.dump(manifest, f, indent=2, ensure_ascii=False)
    print(f'\n📋 Manifest saved: {path}')
    print(f'   Contains {len(manifest)} image mappings')
    return path


# ─── Main ──────────────────────────────────────────────────────────────────

def main():
    token = sys.argv[1] if len(sys.argv) > 1 else os.environ.get('FIGMA_API_TOKEN', '')

    if not token:
        print('❌ No token provided!')
        print('Usage: python3 scripts/figma-batch-download.py <FIGMA_TOKEN>')
        print('   or: export FIGMA_API_TOKEN=<token>')
        sys.exit(1)

    print('=' * 60)
    print('  Figma Batch Image Downloader — ONE API Call')
    print('=' * 60)

    # Step 1: Load cache
    print('\n📂 Step 1: Loading Figma JSON cache...')
    with open(CACHE_PATH, 'r') as f:
        data = json.load(f)
    print(f'   Cache: {os.path.getsize(CACHE_PATH)/1024/1024:.1f} MB')

    # Step 2: Scan all images
    print('\n🔍 Step 2: Scanning for ALL image nodes...')
    all_images = scan_image_nodes(data)
    print(f'   Found: {len(all_images)} image fill instances')

    # Step 3: Build mapping
    print('\n🏷️  Step 3: Building smart filename mapping...')
    filename_map, by_nid = build_mapping(all_images)
    print(f'   Unique images: {len(filename_map)}')
    print()
    print('   Key mappings (slides & modals):')
    for nid, filename in filename_map.items():
        img = by_nid[nid]
        if img['page'].startswith('Slide') or 'تجربة' in img['page'] or 'محلية' in img['page'] or 'أثر' in img['page']:
            print(f'     {nid} → {filename}  [{img["node_name"]}]')

    # Step 4: Save manifest
    print('\n📋 Step 4: Saving manifest...')
    save_manifest(filename_map, by_nid, OUTPUT_DIR)

    # Step 5: Batch download
    print('\n🚀 Step 5: Batch downloading all images...')

    # Check existing files
    to_download = []
    already_have = []
    for nid, filename in filename_map.items():
        filepath = os.path.join(OUTPUT_DIR, filename)
        if os.path.exists(filepath) and os.path.getsize(filepath) > 1000:
            already_have.append(nid)
        else:
            to_download.append(nid)

    print(f'   Already downloaded: {len(already_have)}')
    print(f'   Need to download: {len(to_download)}')

    if not to_download:
        print('\n✅ All images already downloaded! No API call needed.')
        return

    batch_download(to_download, filename_map, by_nid, token, OUTPUT_DIR)


if __name__ == '__main__':
    main()
