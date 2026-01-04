# Google Form Setup Instructions

## How to Set Up Google Forms Integration

### Step 1: Create Your Google Form
1. Go to [Google Forms](https://forms.google.com)
2. Create a new form for course enrollment
3. Add fields like:
   - Name
   - Email
   - Phone
   - Course Selection (dropdown or text field)
   - Message/Comments

### Step 2: Get Your Form URL
1. Click the "Send" button in your Google Form
2. Click the link icon (🔗) to get the shareable URL
3. Copy the URL (it will look like: `https://docs.google.com/forms/d/e/YOUR_FORM_ID/viewform`)

### Step 3: Update the Form URL in Code
1. Open `app/courses/page.tsx`
2. Find the line: `const GOOGLE_FORM_URL = "..."`
3. Replace with your actual Google Form URL

### Step 4: (Optional) Pre-fill Course Name in Form

To automatically pass the course name to your Google Form:

1. **Find Entry IDs:**
   - In your Google Form, click the three dots (⋮) → Get pre-filled link
   - Fill in "test" for the course field and submit
   - Copy the URL - it will have `entry.XXXXXX=test` in it
   - Note the `entry.XXXXXX` number (this is your field ID)

2. **Update the Code:**
   - In `app/courses/page.tsx`, find the `handleEnroll` function
   - Update it to include the entry parameter:
   ```typescript
   const handleEnroll = (courseTitle: string) => {
     const entryId = "entry.XXXXXX"; // Replace with your actual entry ID
     const formUrl = `${GOOGLE_FORM_URL}?${entryId}=${encodeURIComponent(courseTitle)}`;
     window.open(formUrl, "_blank", "noopener,noreferrer");
   };
   ```

### Example:
If your course field entry ID is `entry.123456789`, the code would look like:
```typescript
const handleEnroll = (courseTitle: string) => {
  const entryId = "entry.123456789";
  const formUrl = `${GOOGLE_FORM_URL}?${entryId}=${encodeURIComponent(courseTitle)}`;
  window.open(formUrl, "_blank", "noopener,noreferrer");
};
```

This way, when a user clicks "Enroll Now" on a course, the form will open with the course name already filled in!

