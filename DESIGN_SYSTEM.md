# EduPortal LMS - Design System & Color Palette

## 🎨 Color Palette

### Primary Colors (Teacher Dashboard)

#### Purple Gradient (Main Brand)
```css
/* Primary Gradient */
from-[#653dd0] to-[#7e80d9]      /* Purple gradient for teachers */
hover:from-[#5632b8] hover:to-[#6d6fc7]  /* Hover state */

/* Background Variants */
bg-[#653dd0]      /* #653dd0 - Solid purple */
bg-[#5632b8]      /* #5632b8 - Darker hover */
```

### Primary Colors (Admin Dashboard)

#### Light Purple Gradient (Admin Brand)
```css
/* Primary Gradient */
from-[#9a9df7] to-[#c4c6fb]      /* Light purple gradient */
hover:from-[#8386f5] hover:to-[#b3b6f9]  /* Hover state */

/* Background Variants */
bg-[#9a9df7]      /* #9a9df7 - Primary light purple */
bg-[#c4c6fb]      /* #c4c6fb - Lighter variant */
bg-[#e8e9fd]      /* #e8e9fd - Very light (for backgrounds) */
bg-[#f0f1fe]      /* #f0f1fe - Ultra light (for backgrounds) */
```

#### Supporting Colors
```css
/* Backgrounds */
bg-slate-50       /* #f8fafc - Light background */
bg-slate-100      /* #f1f5f9 - Card background */
bg-white          /* #ffffff - Primary surface */

/* Text */
text-gray-900     /* #111827 - Primary text */
text-gray-700     /* #374151 - Secondary text */
text-gray-600     /* #4b5563 - Tertiary text */
text-gray-500     /* #6b7280 - Muted text */
```

---

### Primary Colors (Student Dashboard)

#### Blue-Cyan Gradient (Student Brand)
```css
/* Primary Gradient */
from-blue-600 to-cyan-600        /* #2563eb → #0891b2 */
from-blue-700 to-cyan-700        /* #1d4ed8 → #0e7490 (hover state) */

/* Background Variants */
bg-blue-600       /* #2563eb */
bg-cyan-600       /* #0891b2 */
bg-blue-400       /* #60a5fa (lighter) */
bg-cyan-400       /* #22d3ee (lighter) */
```

---

### Status Colors (Universal)

#### Success (Green)
```css
/* Present / Success States */
bg-emerald-600    /* #059669 - Solid button */
bg-emerald-700    /* #047857 - Hover state */
bg-emerald-100    /* #d1fae5 - Light background */
text-emerald-700  /* #047857 - Text */
text-emerald-500  /* #10b981 - Icon */

/* Alternative Green */
bg-green-600      /* #16a34a */
bg-green-100      /* #dcfce7 */
text-green-700    /* #15803d */
```

#### Warning (Amber/Yellow)
```css
/* Late / Warning States */
bg-amber-600      /* #d97706 - Solid button */
bg-amber-700      /* #b45309 - Hover state */
bg-amber-100      /* #fef3c7 - Light background */
bg-amber-50       /* #fffbeb - Very light */
text-amber-700    /* #b45309 - Text */
text-amber-600    /* #d97706 - Heading */
text-amber-900    /* #78350f - Strong text */
border-amber-200  /* #fde68a - Border */

/* Alternative Yellow */
bg-yellow-100     /* #fef9c3 */
text-yellow-700   /* #a16207 */
```

#### Error (Red)
```css
/* Absent / Error States */
bg-red-600        /* #dc2626 - Solid button */
bg-red-700        /* #b91c1c - Hover state */
bg-red-100        /* #fee2e2 - Light background */
bg-red-50         /* #fef2f2 - Very light */
text-red-700      /* #b91c1c - Text */
text-red-600      /* #dc2626 - Strong text */
text-red-500      /* #ef4444 - Icon */
```

#### Info (Blue)
```css
/* Information States */
bg-blue-600       /* #2563eb */
bg-blue-100       /* #dbeafe */
text-blue-700     /* #1d4ed8 */
text-blue-600     /* #2563eb */
```

#### Neutral (Gray)
```css
/* Unmarked / Disabled States */
bg-gray-100       /* #f3f4f6 */
bg-gray-300       /* #d1d5db - Disabled */
bg-gray-600       /* #4b5563 - Dark button */
bg-gray-700       /* #374151 - Hover state */
text-gray-600     /* #4b5563 */
text-gray-500     /* #6b7280 - Disabled text */
```

---

## 📐 Component Styles

### Cards
```css
/* Standard Card */
bg-white rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow-lg transition-shadow

/* Gradient Card (Feature) */
bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl p-5 text-white shadow-lg hover:shadow-xl

/* Stats Card */
bg-white rounded-xl border border-gray-200 p-5 hover:shadow-lg transition-shadow
```

### Buttons

#### Primary Button (Teacher)
```css
bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg shadow hover:from-indigo-700 hover:to-purple-700 transition-all
px-4 py-2.5 text-sm font-medium
```

#### Primary Button (Student)
```css
bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg shadow hover:from-blue-700 hover:to-cyan-700 transition-all
px-4 py-2.5 text-sm font-medium
```

#### Secondary Button
```css
bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors
px-4 py-2.5 text-sm font-medium
```

#### Success Button
```css
bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors
px-4 py-2.5 text-sm font-medium
```

#### Danger Button
```css
bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors
px-4 py-2.5 text-sm font-medium
```

### Input Fields
```css
/* Standard Input */
border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent
px-4 py-2.5 text-sm

/* With Icon */
pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg w-full
```

### Badges/Status Pills
```css
/* Success */
inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium bg-emerald-100 text-emerald-700

/* Warning */
inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium bg-amber-100 text-amber-700

/* Error */
inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium bg-red-100 text-red-700

/* Info */
inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium bg-blue-100 text-blue-700

/* Neutral */
inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium bg-gray-100 text-gray-600
```

### Avatars
```css
/* Teacher */
bg-gradient-to-br from-indigo-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold

/* Student */
bg-gradient-to-br from-blue-600 to-cyan-600 rounded-full flex items-center justify-center text-white font-bold

/* Alternative Colors */
from-indigo-400 to-purple-400  /* Lighter variant */
from-blue-400 to-cyan-400      /* Lighter variant */
```

---

## 🎯 Usage Guidelines

### When to Use Each Color

#### Teacher Dashboard
- **Primary Actions**: Indigo-Purple gradient
- **Navigation Active**: Indigo-Purple gradient with white text
- **Logo/Branding**: Indigo-Purple gradient

#### Student Dashboard
- **Primary Actions**: Blue-Cyan gradient
- **Navigation Active**: Blue-Cyan gradient with white text
- **Logo/Branding**: Blue-Cyan gradient

#### Status Indicators (Universal)
- **Present/Success**: Emerald/Green
- **Absent/Error**: Red
- **Late/Warning**: Amber/Yellow
- **Pending/Unmarked**: Gray
- **Information**: Blue

### Gradient Combinations
```css
/* Teacher Theme */
from-indigo-600 to-purple-600    /* Primary */
from-indigo-700 to-purple-700    /* Hover */
from-indigo-400 to-purple-400    /* Light variant */

/* Student Theme */
from-blue-600 to-cyan-600        /* Primary */
from-blue-700 to-cyan-700        /* Hover */
from-blue-400 to-cyan-400        /* Light variant */

/* Success */
from-green-600 to-emerald-600    /* Optional gradient */

/* Backgrounds */
from-slate-50 to-slate-100       /* Subtle gradient for sidebars */
```

---

## 📱 Responsive Design

### Breakpoints
```css
sm:   640px   /* Small devices (phones landscape) */
md:   768px   /* Medium devices (tablets) */
lg:   1024px  /* Large devices (desktops) */
xl:   1280px  /* Extra large devices */
2xl:  1536px  /* 2X large devices */
```

### Common Patterns
```css
/* Mobile-first spacing */
p-4 sm:p-6 lg:p-8

/* Grid layouts */
grid-cols-1 sm:grid-cols-2 lg:grid-cols-3
grid-cols-2 lg:grid-cols-5

/* Text sizing */
text-2xl md:text-3xl font-bold
text-sm md:text-base

/* Flexbox responsive */
flex-col sm:flex-row gap-3
```

---

## 🎭 Animation & Transitions

### Standard Transitions
```css
transition-all        /* For size, color, shadow changes */
transition-colors     /* For color-only changes */
transition-shadow     /* For shadow changes */
transition-transform  /* For transforms */
```

### Hover Effects
```css
hover:shadow-lg        /* Card elevation */
hover:shadow-xl        /* Enhanced elevation */
hover:bg-gray-50       /* Background change */
hover:scale-105        /* Slight scale */
```

---

## 📊 Typography

### Headings
```css
/* Page Title */
text-2xl md:text-3xl font-bold text-gray-900

/* Section Title */
text-lg font-semibold text-gray-900

/* Card Title */
text-base font-semibold text-gray-900

/* Subsection */
text-sm font-medium text-gray-700
```

### Body Text
```css
/* Primary */
text-sm md:text-base text-gray-900

/* Secondary */
text-sm text-gray-600

/* Tertiary/Muted */
text-xs text-gray-500
```

---

## 🎪 Shadows

```css
shadow-sm      /* Subtle elevation */
shadow         /* Standard card */
shadow-md      /* Medium elevation */
shadow-lg      /* High elevation */
shadow-xl      /* Very high elevation */
shadow-2xl     /* Maximum elevation */

/* Custom shadows for buttons */
shadow-lg shadow-indigo-500/30    /* Colored shadow */
shadow-lg shadow-blue-500/30      /* Colored shadow */
```

---

## 🔧 Best Practices

1. **Consistency**: Always use the defined color palette
2. **Gradients**: Use gradients sparingly for primary actions and branding
3. **Contrast**: Ensure text has sufficient contrast (WCAG AA minimum)
4. **Hover States**: Always provide visual feedback on interactive elements
5. **Spacing**: Use consistent spacing with Tailwind's spacing scale
6. **Shadows**: Use shadows to create visual hierarchy
7. **Responsive**: Design mobile-first, then enhance for larger screens
8. **Accessibility**: Include aria-labels, proper semantic HTML, and focus states

---

## 📝 Quick Reference

### Teacher Dashboard Quick Copy
```css
/* Primary Gradient */
bg-gradient-to-r from-indigo-600 to-purple-600

/* Active Nav */
bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md

/* Hover Nav */
hover:bg-white hover:shadow-sm
```

### Student Dashboard Quick Copy
```css
/* Primary Gradient */
bg-gradient-to-r from-blue-600 to-cyan-600

/* Active Nav */
bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-md

/* Hover Nav */
hover:bg-white hover:shadow-sm
```

### Status Quick Copy
```css
/* Present */
bg-emerald-100 text-emerald-700

/* Absent */
bg-red-100 text-red-700

/* Late */
bg-amber-100 text-amber-700

/* Pending */
bg-gray-100 text-gray-600
```

---

## 🌈 Color Values Reference

| Color Name | Tailwind Class | Hex Value |
|------------|---------------|-----------|
| Indigo 600 | bg-indigo-600 | #4f46e5 |
| Indigo 700 | bg-indigo-700 | #4338ca |
| Purple 600 | bg-purple-600 | #9333ea |
| Purple 700 | bg-purple-700 | #7e22ce |
| Blue 600 | bg-blue-600 | #2563eb |
| Cyan 600 | bg-cyan-600 | #0891b2 |
| Emerald 600 | bg-emerald-600 | #059669 |
| Red 600 | bg-red-600 | #dc2626 |
| Amber 600 | bg-amber-600 | #d97706 |
| Gray 900 | text-gray-900 | #111827 |

---

**Version**: 1.0
**Last Updated**: November 2024
**Maintained By**: EduPortal Design Team
