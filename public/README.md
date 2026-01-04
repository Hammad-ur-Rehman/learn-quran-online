# Public Folder

This folder is for static assets like images, icons, fonts, and other files that should be served directly.

## How to Use Images

Place your image files directly in this folder, then reference them in your code:

### Using regular HTML img tag:
```jsx
<img src="/logo.png" alt="Logo" />
```

### Using Next.js Image component (recommended):
```jsx
import Image from "next/image";

<Image src="/hero-image.jpg" alt="Hero" width={800} height={600} />
```

## Important Notes:

- Files in the `public` folder are served from the root URL (`/`)
- If you put an image at `public/images/logo.png`, reference it as `/images/logo.png`
- Don't include `public` in the path when referencing files
- For best performance, use the Next.js `Image` component instead of regular `<img>` tags

## Example Structure:
```
public/
  ├── logo.png
  ├── favicon.ico
  ├── images/
  │   ├── hero.jpg
  │   ├── courses/
  │   │   └── course1.jpg
  │   └── testimonials/
  │       └── student1.jpg
  └── icons/
      └── whatsapp.svg
```

