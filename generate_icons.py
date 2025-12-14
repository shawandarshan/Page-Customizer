#!/usr/bin/env python3
"""
Generate icons for Page Customizer Chrome Extension
Theme: Neon browser window with wrench and gear
"""

try:
    from PIL import Image, ImageDraw, ImageFont
    import os
    import math
except ImportError:
    print("Pillow is required. Install it with: pip3 install Pillow")
    exit(1)

def get_neon_color(progress):
    """Get neon gradient color from magenta/purple to blue"""
    # Magenta/purple: (255, 0, 255) or similar
    # Blue: (0, 100, 255) or similar
    r = int(255 * (1 - progress))
    g = int(100 * progress)
    b = 255
    return (r, g, b)

def draw_glow_line(draw, coords, color, width, glow_width=None):
    """Draw a line with glow effect"""
    if glow_width is None:
        glow_width = width * 3
    
    # Draw glow layers (outer to inner)
    for i in range(glow_width, 0, -1):
        alpha = i / glow_width
        glow_color = tuple(int(c * alpha * 0.3) for c in color)
        draw.line(coords, fill=glow_color, width=int(width + i * 2))
    
    # Draw main line
    draw.line(coords, fill=color, width=width)

def draw_glow_ellipse(draw, bbox, color, width, glow_width=None):
    """Draw an ellipse with glow effect"""
    if glow_width is None:
        glow_width = width * 3
    
    # Draw glow layers
    for i in range(glow_width, 0, -1):
        alpha = i / glow_width
        glow_color = tuple(int(c * alpha * 0.3) for c in color)
        expanded_bbox = [
            bbox[0] - i, bbox[1] - i,
            bbox[2] + i, bbox[3] + i
        ]
        draw.ellipse(expanded_bbox, outline=glow_color, width=int(width + i))
    
    # Draw main ellipse
    draw.ellipse(bbox, outline=color, width=width)

def create_icon(size):
    """Create an icon with neon browser window, wrench, and gear"""
    # Create image with black background
    img = Image.new('RGB', (size, size), color='#000000')
    draw = ImageDraw.Draw(img)
    
    center = size / 2
    margin = size * 0.1
    
    # Browser window dimensions
    browser_width = size * 0.7
    browser_height = size * 0.6
    browser_x = center - browser_width / 2
    browser_y = margin
    
    corner_radius = size * 0.03
    
    # Draw browser window outline with neon glow
    # Top bar
    top_bar_height = size * 0.12
    top_bar_y = browser_y
    
    # Window controls (three dots)
    dot_spacing = size * 0.04
    dot_y = top_bar_y + top_bar_height / 2
    dot_size = max(1, size // 40)
    
    for i, dot_x in enumerate([browser_x + size * 0.05, browser_x + size * 0.05 + dot_spacing, browser_x + size * 0.05 + dot_spacing * 2]):
        progress = (dot_x - browser_x) / browser_width
        color = get_neon_color(progress)
        draw_glow_ellipse(draw, 
            [dot_x - dot_size, dot_y - dot_size, dot_x + dot_size, dot_y + dot_size],
            color, max(1, size // 60))
    
    # Browser window frame
    window_inner_y = top_bar_y + top_bar_height
    
    # Top line
    progress_start = 0.0
    progress_end = 1.0
    color_start = get_neon_color(progress_start)
    color_end = get_neon_color(progress_end)
    draw_glow_line(draw, 
        [browser_x + corner_radius, top_bar_y, browser_x + browser_width - corner_radius, top_bar_y],
        color_start, max(2, size // 32))
    
    # Left line
    draw_glow_line(draw,
        [browser_x, top_bar_y + corner_radius, browser_x, browser_y + browser_height - corner_radius],
        color_start, max(2, size // 32))
    
    # Right line
    draw_glow_line(draw,
        [browser_x + browser_width, top_bar_y + corner_radius, browser_x + browser_width, browser_y + browser_height - corner_radius],
        color_end, max(2, size // 32))
    
    # Bottom line
    draw_glow_line(draw,
        [browser_x + corner_radius, browser_y + browser_height, browser_x + browser_width - corner_radius, browser_y + browser_height],
        color_end, max(2, size // 32))
    
    # Content placeholders inside browser
    content_margin = size * 0.05
    content_y = window_inner_y + content_margin
    content_height = browser_height - top_bar_height - content_margin * 2
    
    # Left rectangle (image/media frame)
    rect_width = size * 0.25
    rect_height = content_height * 0.6
    rect_x = browser_x + content_margin
    rect_y = content_y
    
    progress = (rect_x + rect_width/2 - browser_x) / browser_width
    rect_color = get_neon_color(progress)
    
    # Draw rectangle with glow
    glow_layers = max(2, size // 20)
    for i in range(glow_layers, 0, -1):
        alpha = i / max(glow_layers, 1)
        glow_color = tuple(int(c * alpha * 0.3) for c in rect_color)
        expanded_rect = [
            rect_x - i, rect_y - i,
            rect_x + rect_width + i, rect_y + rect_height + i
        ]
        draw.rectangle(expanded_rect, outline=glow_color, width=max(1, size // 40))
    
    draw.rectangle(
        [rect_x, rect_y, rect_x + rect_width, rect_y + rect_height],
        outline=rect_color, width=max(2, size // 32))
    
    # Right side text lines
    text_x = rect_x + rect_width + content_margin
    text_width = browser_width - (text_x - browser_x) - content_margin
    line_spacing = size * 0.03
    line_heights = [0.15, 0.25, 0.2]  # Relative heights
    
    for i, line_height_ratio in enumerate(line_heights):
        line_y = content_y + i * (line_spacing + content_height * 0.15)
        line_length = text_width * (0.6 + i * 0.15)  # Varying lengths
        
        progress = (text_x + line_length/2 - browser_x) / browser_width
        line_color = get_neon_color(progress)
        
        draw_glow_line(draw,
            [text_x, line_y, text_x + line_length, line_y],
            line_color, max(2, size // 40))
    
    # Draw gear (behind wrench)
    gear_center_x = browser_x + browser_width - size * 0.15
    gear_center_y = browser_y + browser_height - size * 0.1
    gear_radius = size * 0.12
    gear_teeth = 8
    
    progress = (gear_center_x - browser_x) / browser_width
    gear_color = get_neon_color(progress)
    
    # Draw gear teeth
    for i in range(gear_teeth):
        angle = (i * 2 * math.pi) / gear_teeth
        outer_radius = gear_radius * 1.2
        inner_radius = gear_radius * 0.7
        
        x1 = gear_center_x + math.cos(angle) * inner_radius
        y1 = gear_center_y + math.sin(angle) * inner_radius
        x2 = gear_center_x + math.cos(angle) * outer_radius
        y2 = gear_center_y + math.sin(angle) * outer_radius
        
        draw_glow_line(draw, [x1, y1, x2, y2], gear_color, max(2, size // 32))
    
    # Draw gear center circle
    draw_glow_ellipse(draw,
        [gear_center_x - gear_radius * 0.4, gear_center_y - gear_radius * 0.4,
         gear_center_x + gear_radius * 0.4, gear_center_y + gear_radius * 0.4],
        gear_color, max(2, size // 32))
    
    # Draw wrench (in front of gear)
    wrench_length = size * 0.25
    wrench_angle = math.pi / 4  # 45 degrees
    wrench_start_x = gear_center_x - size * 0.1
    wrench_start_y = gear_center_y - size * 0.05
    
    wrench_end_x = wrench_start_x + math.cos(wrench_angle) * wrench_length
    wrench_end_y = wrench_start_y + math.sin(wrench_angle) * wrench_length
    
    progress = (wrench_end_x - browser_x) / browser_width
    wrench_color = get_neon_color(progress)
    
    # Wrench handle
    handle_width = max(2, size // 40)
    draw_glow_line(draw,
        [wrench_start_x, wrench_start_y, wrench_end_x, wrench_end_y],
        wrench_color, handle_width)
    
    # Wrench head (open end)
    head_size = size * 0.08
    head_center_x = wrench_start_x
    head_center_y = wrench_start_y
    
    # Draw wrench head as a U-shape
    head_opening = head_size * 0.4
    head_thickness = max(2, size // 35)
    
    # Left side of head
    draw_glow_line(draw,
        [head_center_x - head_size/2, head_center_y - head_size/2,
         head_center_x - head_size/2, head_center_y + head_size/2],
        wrench_color, head_thickness)
    
    # Top of head
    draw_glow_line(draw,
        [head_center_x - head_size/2, head_center_y - head_size/2,
         head_center_x - head_opening, head_center_y - head_size/2],
        wrench_color, head_thickness)
    
    # Right side of head
    draw_glow_line(draw,
        [head_center_x - head_opening, head_center_y - head_size/2,
         head_center_x - head_opening, head_center_y + head_size/2],
        wrench_color, head_thickness)
    
    # Bottom of head
    draw_glow_line(draw,
        [head_center_x - head_size/2, head_center_y + head_size/2,
         head_center_x - head_opening, head_center_y + head_size/2],
        wrench_color, head_thickness)
    
    return img

def main():
    """Generate all required icon sizes"""
    sizes = [16, 48, 128]
    icons_dir = 'icons'
    
    # Create icons directory if it doesn't exist
    os.makedirs(icons_dir, exist_ok=True)
    
    print("Generating Page Customizer neon icons...")
    for size in sizes:
        icon = create_icon(size)
        filename = f"{icons_dir}/icon{size}.png"
        icon.save(filename, 'PNG')
        print(f"✓ Created {filename} ({size}x{size})")
    
    print("\nAll icons generated successfully!")

if __name__ == '__main__':
    main()
