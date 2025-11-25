# Dropdown Menu Debug Guide

## Issue: Profile dropdown not showing on admin page

### Changes Made:
1. ✅ Removed controlled state (`dropdownOpen`, `setDropdownOpen`)
2. ✅ Added `forceMount` prop to ensure dropdown renders
3. ✅ Dropdown menu component already has proper z-index

### Debugging Steps:

#### 1. Check if dropdown is rendering
Open browser DevTools (F12) and:
1. Click on the profile avatar
2. Go to Elements/Inspector tab
3. Search for "dropdown-menu-content" in the DOM
4. If you see it, the dropdown is rendering but might be hidden

#### 2. Check for CSS conflicts
In DevTools Console, run:
```javascript
// Check if dropdown exists
document.querySelector('[data-slot="dropdown-menu-content"]')

// Check its computed styles
const dropdown = document.querySelector('[data-slot="dropdown-menu-content"]')
if (dropdown) {
  console.log('Display:', window.getComputedStyle(dropdown).display)
  console.log('Visibility:', window.getComputedStyle(dropdown).visibility)
  console.log('Opacity:', window.getComputedStyle(dropdown).opacity)
  console.log('Z-index:', window.getComputedStyle(dropdown).zIndex)
  console.log('Position:', window.getComputedStyle(dropdown).position)
}
```

#### 3. Check for JavaScript errors
1. Open Console tab in DevTools
2. Click the profile avatar
3. Look for any red error messages
4. Common errors:
   - "Cannot read property 'logout' of undefined" → Auth hook not loaded
   - "currentUser is undefined" → User data not loaded

#### 4. Verify the dropdown trigger
In the admin page, the dropdown should be triggered by clicking the Avatar button. Check:
```javascript
// In browser console
document.querySelector('[data-slot="dropdown-menu-trigger"]')
```

#### 5. Test with simplified dropdown
If still not working, try this temporary test:

Replace the dropdown section in admin page with:
```tsx
<DropdownMenu>
  <DropdownMenuTrigger asChild>
    <Button variant="outline">Open Menu</Button>
  </DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuItem>Test Item 1</DropdownMenuItem>
    <DropdownMenuItem>Test Item 2</DropdownMenuItem>
    <DropdownMenuItem onClick={() => alert('Clicked!')}>
      Test Item 3
    </DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>
```

If this works, the issue is with the Avatar/Button styling.

### Common Issues & Solutions:

#### Issue 1: Dropdown renders but is invisible
**Solution**: Check if there's a parent element with `overflow: hidden`
```javascript
// Check parent overflow
const trigger = document.querySelector('[data-slot="dropdown-menu-trigger"]')
let parent = trigger?.parentElement
while (parent) {
  const overflow = window.getComputedStyle(parent).overflow
  if (overflow === 'hidden') {
    console.log('Found overflow:hidden on:', parent)
  }
  parent = parent.parentElement
}
```

#### Issue 2: Dropdown appears behind other elements
**Solution**: Already fixed - dropdown has max z-index

#### Issue 3: Click event not working
**Solution**: Check if there's a click handler preventing default
```javascript
// Test click
const trigger = document.querySelector('[data-slot="dropdown-menu-trigger"]')
trigger?.click()
```

#### Issue 4: Radix UI Portal not working
**Solution**: The DropdownMenuContent component uses Portal by default, which should work

### Quick Fix Options:

#### Option 1: Use modal prop
```tsx
<DropdownMenu modal={false}>
  {/* ... */}
</DropdownMenu>
```

#### Option 2: Remove forceMount temporarily
```tsx
<DropdownMenuContent className="w-56" align="end">
  {/* ... */}
</DropdownMenuContent>
```

#### Option 3: Add explicit portal container
In your layout.tsx or page.tsx, add:
```tsx
<div id="dropdown-portal" />
```

Then modify dropdown-menu.tsx to use it:
```tsx
<DropdownMenuPrimitive.Portal container={document.getElementById('dropdown-portal')}>
```

### Verification:

After clicking the avatar, you should see:
1. ✅ Dropdown menu appears below the avatar
2. ✅ Shows user name and email
3. ✅ Shows "Settings" option
4. ✅ Shows "Log out" option
5. ✅ Clicking "Log out" triggers logout function

### Still Not Working?

Try this alternative implementation using a simple button:

```tsx
{/* Temporary logout button for testing */}
<Button 
  variant="outline" 
  size="sm"
  onClick={logout}
>
  <LogOut className="mr-2 h-4 w-4" />
  Logout
</Button>
```

This will at least give you logout functionality while we debug the dropdown.

### Browser-Specific Issues:

- **Chrome/Edge**: Should work fine
- **Firefox**: Check if `layout.tsx` has proper viewport meta tag
- **Safari**: May need `-webkit-` prefixes for animations

### Next Steps:

1. Open the admin page in your browser
2. Open DevTools (F12)
3. Click the profile avatar
4. Check Console for errors
5. Check Elements tab for dropdown-menu-content
6. Report back what you see!
