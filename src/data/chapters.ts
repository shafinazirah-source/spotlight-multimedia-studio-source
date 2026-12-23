import type { ChapterTheme } from '../types/curriculum';

export const CHAPTERS: ChapterTheme[] = [
  {
    id: 'ch1',
    number: 1,
    title: 'Introduction to Multimedia',
    themeName: 'Digital Creativity',
    tagline: 'Purple, lavender & cyan studio exploring WYSIWYG layout, toolbars, and digital objects.',
    openingStory:
      'Think back to the excitement of a three-ring circus: acrobats soaring overhead, lights shifting, music playing, and colorful banners everywhere. Multimedia works the same way—combining text, graphics, video, animation, and sound on a computer to bring ideas to life.',
    paletteLabel: 'Pastel Lavender · Soft Purple',
    pageBg: 'bg-gradient-to-br from-[#EDE9FE] via-[#FAF7FF] to-[#E9D5FF]/85',
    heroGradient: 'from-[#6D28D9] via-[#7C3AED] to-[#9333EA]',
    cardSurface: 'bg-white/95',
    cardBorder: 'border-[#DDD6FE]',
    accentBg: 'bg-[#6D28D9]',
    accentHoverBg: 'hover:bg-[#5B21B6]',
    accentText: 'text-[#6D28D9]',
    softTintBg: 'bg-[#EDE9FE]/80',
    softTintBorder: 'border-[#DDD6FE]',
    softTintText: 'text-[#4C1D95]',
    badgeGradient: 'from-[#7C3AED] to-[#A855F7]',
    isDark: false,
    bungaColor: '#6D28D9',
    bungaAccent: '#EDE9FE',
    lessons: [
      {
        id: '1-1',
        number: 'Lesson 1-1',
        title: 'Multimedia Basics',
        subtitle: 'Desktop publishing, WYSIWYG previews, pasteboards, layout guides, and window anatomy',
        pdfPages: 'Pages 2–7 (PDF pp. 2–5)',
        objectives: [
          'Define multimedia, desktop publishing software, and video editing software',
          'Understand WYSIWYG and identify pasteboard and blue layout guides',
          'Explore parts of the publishing window: title bar, menu bar, toolbars, rulers, scroll bars, and coordinates',
        ],
        keyTerms: [
          { term: 'Multimedia', definition: 'Presenting text, graphics, video, animation, and sound through a computer.', source: 'textbook' },
          { term: 'WYSIWYG', definition: 'Acronym for "What You See Is What You Get"—the screen shows how the final document will print.', source: 'textbook' },
          { term: 'Pasteboard', definition: 'Gray area outside the page edges used to temporarily hold graphics or text before placing them.', source: 'textbook' },
          { term: 'Layout guides', definition: 'Blue lines indicating page margins (commonly one inch from the page borders).', source: 'textbook' },
          { term: 'ScreenTip', definition: 'Small pop-up label showing a toolbar button’s name when you hover over it.', source: 'textbook' },
        ],
        originalTextbook: {
          summary:
            'In Spotlight On Multimedia and Publications (Lesson 1-1), Jennifer Gipp introduces Microsoft Publisher as a desktop publishing tool where the workspace resembles a real sheet of paper surrounded by a staging pasteboard and helpful navigation bars.',
          sections: [
            {
              heading: 'Starting a Blank Publication & WYSIWYG',
              bullets: [
                'Choose Blank Publications -> Full Page (or Postcard, Business Card, Banner, Poster, Web Page) from the task pane.',
                'The screen displays your sheet of paper in WYSIWYG ("What You See Is What You Get") mode—just like ROY G. BIV is an acronym for rainbow colors, WYSIWYG reminds you the screen matches the printed output.',
                'A blue rectangle inside the edges marks the layout guides (page margins). Placing elements outside them risks printer clipping.',
                'The surrounding gray workspace is the pasteboard, ideal for holding text or images while designing.',
              ],
            },
            {
              heading: 'Parts of the Publishing Window',
              bullets: [
                'Title Bar: Blue top bar showing the document name, program name, and Minimize, Maximize/Restore Down, and Close buttons.',
                'Menu Bar: Row of words (File, Edit, View, Insert, Format, Tools, etc.) that pull down command lists.',
                'Standard Toolbar: Shortcuts for New, Open, Save, Print, and Print Preview.',
                'Formatting Toolbar: Shortcuts for Styles, Font, Size, Bold/Italic, Alignment, and Color.',
                'Rulers (top & left, measured in inches), Scroll Bars (right & bottom), and Status indicators at the bottom: Page Count, Object Position coordinates, and Object Size.',
              ],
            },
          ],
          callouts: [
            { type: 'Tip & Trick', text: 'Right-click the light blue toolbar area at the top of the screen or choose View -> Toolbars to toggle any missing toolbars.' },
            { type: 'Important Info', text: 'Hover your mouse pointer over any toolbar button without clicking to trigger a ScreenTip showing its exact name.' },
          ],
        },
        simpleExplanation:
          'Imagine arranging cutouts on a physical art desk before gluing them down. The white paper in the center is your final page, the blue lines are safe borders so your printer won’t chop off words, and the gray pasteboard around the paper is your desk space for holding extra pieces until you are ready!',
        additionalNotes: {
          whatItMeans:
            'Multimedia combines five core media types—text, graphics, audio, video, and animation—into one interactive experience. Desktop publishing (DTP) software gives you exact control over where each visual piece sits on a page.',
          whyItMatters:
            'Understanding window anatomy (rulers, guides, pasteboard, and toolbars) saves hours of guesswork and prevents misaligned headlines or cut-off margins when documents are printed or exported.',
          howItWorks:
            'DTP programs render pages using live page geometry (inches/pixels) mapped to a visual canvas. Coordinates in the status bar track X/Y placement and exact width/height of the active object.',
          purpose:
            'To give learners a clear mental model of how screen previews, safe margins, and temporary pasteboards work together before printing or exporting.',
          whereItIsUsed:
            'School newspapers, event flyers, science posters, magazine spreads, social media templates, and digital portfolios.',
          practicalApplications: [
            'Staging 3–4 candidate logos on the pasteboard while testing which one fits your header.',
            'Using top and left rulers to align columns evenly across a two-column newsletter.',
            'Checking ScreenTips and coordinates before sending a poster to a color printer.',
          ],
        },
        realLifeExamples: [
          {
            title: 'School Book Fair Poster',
            context: 'Print & Layout Design',
            description: 'A student places three book cover images on the gray pasteboard, enables blue layout guides so text stays 1 inch from the edge, and checks the WYSIWYG preview before printing 50 copies.',
          },
          {
            title: 'Museum Exhibition Placard',
            context: 'Editorial Typography',
            description: 'Curators use rulers and object-size readouts to ensure every exhibit card has identical 0.5-inch margins and consistent font sizing.',
          },
        ],
        recommendedAppIds: ['canva', 'powerpoint', 'photoshop', 'publisher'],
        bungaIntro: 'Hi! I am BUNGA! Welcome to Chapter 1—click the interactive computer workspace below to inspect toolbars, guides, and multimedia icons!',
      },
      {
        id: '1-2',
        number: 'Lesson 1-2',
        title: 'Creating Objects',
        subtitle: 'Objects toolbar, text boxes, tables, WordArt, Save vs. Save As, clip art, photos, and shapes',
        pdfPages: 'Pages 8–18 (PDF pp. 6–11)',
        objectives: [
          'Create and resize text boxes, tables, and bent WordArt headlines using the Objects toolbar',
          'Distinguish between Save and Save As when managing document versions',
          'Insert clip art, photos from disk, lines, arrows, perfect circles/squares (Shift), and AutoShape callouts',
        ],
        keyTerms: [
          { term: 'Handles', definition: 'Eight small white circles at the sides and corners of a selected object used to enlarge or reduce its size.', source: 'textbook' },
          { term: 'Cell', definition: 'An individual box in a table where a column and a row meet.', source: 'textbook' },
          { term: 'WordArt', definition: 'Text that can be bent into special shapes, curves, and decorative designs.', source: 'textbook' },
          { term: 'Save As', definition: 'Command used to rename a file or save it to a new location while keeping the original file intact.', source: 'textbook' },
        ],
        originalTextbook: {
          summary:
            'Lesson 1-2 walks through building an entire multi-object page using the vertical Objects Toolbar on the left side of the workspace—combining text boxes, tables, WordArt, images, shapes, and callouts.',
          sections: [
            {
              heading: 'Text Boxes, Tables & WordArt',
              bullets: [
                'Select Objects (white arrow) is active whenever you are not drawing a new shape.',
                'Click Text Box, drag on the page, and press F9 to zoom back and forth between Full Page and 100% view.',
                'Click Insert Table, choose rows and columns (e.g., 2x2), and press Tab to jump from cell to cell.',
                'Click Insert WordArt, pick a horizontal bent design, type your text, and drag it into place inside the layout guides.',
              ],
            },
            {
              heading: 'Saving, Images & Precision Shapes',
              bullets: [
                'Use Save to update the current file; use Save As when you want a new filename/location without overwriting the original.',
                'Picture Frame offers Clip Art, Picture from File, Empty Picture Frame, or Scanner/Camera.',
                'Holding Shift while drawing makes a Line perfectly straight, an Oval a perfect circle, and a Rectangle a perfect square.',
                'AutoShapes -> Callouts (speech/thought bubbles) include a yellow diamond handle at the origin tip so you can point it at a character.',
              ],
            },
          ],
          callouts: [
            { type: 'Tip & Trick', text: 'When drawing an Arrow, the arrowhead appears where you release the mouse—so drag toward the object you want to point to!' },
            { type: 'Hint', text: 'Double-click any shape or line (or use the Fill Color button on the Formatting toolbar) to quickly change its color.' },
          ],
        },
        simpleExplanation:
          'Every poster or flyer is built out of separate building blocks called "objects"—text boxes, tables, pictures, and shapes. Because each object floats independently with 8 resize handles, you can move, stretch, color, and point callout bubbles without messing up the rest of the page!',
        additionalNotes: {
          whatItMeans:
            'Object-based design treats every piece of text, photo, and geometry as an independent container rather than a single flat sheet of typed lines.',
          whyItMatters:
            'Knowing the difference between Save and Save As protects earlier drafts, while Shift-constrained drawing keeps badges, dividers, and icons geometrically crisp.',
          howItWorks:
            'Vector shapes (lines, circles, AutoShapes) store mathematical coordinates so they stay sharp at any zoom level, whereas raster photos rely on pixel grids.',
          purpose:
            'To teach how individual building blocks—text boxes, tables, WordArt, photos, and callouts—can be moved, resized, and saved safely without losing drafts.',
          whereItIsUsed:
            'Infographics, comic strips with speech callouts, product comparison tables, event schedules, and school club flyers.',
          practicalApplications: [
            'Pressing F9 to inspect small 10pt captions at 100% zoom, then pressing F9 again to check full-page balance.',
            'Using Save As ("Poster_v2") before experimenting with a bold new color layout.',
            'Holding Shift to create uniform square profile frames and straight connector arrows.',
          ],
        },
        realLifeExamples: [
          {
            title: 'Science Water Cycle Infographic',
            context: 'Educational Diagram',
            description: 'Students combine a bent WordArt title, Shift-constrained arrow pointers, labeled text boxes, and clip-art clouds to explain evaporation and condensation.',
          },
          {
            title: 'Pet Adoption Flyer',
            context: 'Community Design',
            description: 'A flyer pairs a photo from file ("Bailey the Cat"), an AutoShape thought-bubble callout pointing to the cat, and a 2x2 table listing age, breed, and contact info.',
          },
        ],
        recommendedAppIds: ['canva', 'powerpoint', 'photoshop', 'publisher'],
        bungaIntro: 'Ready to create objects? Switch WordArt styles, resize shapes, and explore our interactive multimedia studio below!',
      },
    ],
  },
  {
    id: 'ch2',
    number: 2,
    title: 'Working with Objects',
    themeName: 'Graphic Design Studio',
    tagline: 'Coral, peach & orange design studio for rotating text, layering graphics, cropping, and recoloring.',
    openingStory:
      'Think about how an architect designs a dream house on a computer—adding rooms, resizing walls, and testing layouts before building begins. Graphic designers work the exact same way, resizing shapes to exact inches, rotating text 360 degrees, layering images, and cropping photos.',
    paletteLabel: 'Pastel Peach · Baby Pink',
    pageBg: 'bg-gradient-to-br from-[#FFE4D6] via-[#FFF8F6] to-[#FFD1DC]/85',
    heroGradient: 'from-[#C2410C] via-[#DB2777] to-[#EA580C]',
    cardSurface: 'bg-white/95',
    cardBorder: 'border-[#FDBA74]/65',
    accentBg: 'bg-[#C2410C]',
    accentHoverBg: 'hover:bg-[#9A3412]',
    accentText: 'text-[#C2410C]',
    softTintBg: 'bg-[#FFE4E1]/75',
    softTintBorder: 'border-[#F3C5BF]',
    softTintText: 'text-[#7C2D12]',
    badgeGradient: 'from-[#EA580C] to-[#F472B6]',
    isDark: false,
    bungaColor: '#C2410C',
    bungaAccent: '#FFD1DC',
    lessons: [
      {
        id: '2-1',
        number: 'Lesson 2-1',
        title: 'Editing Text & Page Setup',
        subtitle: 'Portrait vs. landscape orientation, exact dimensions, clipboard copy/paste, and 360° free rotation',
        pdfPages: 'Pages 20–24 (PDF pp. 14–15, 42)',
        objectives: [
          'Switch page orientation between Portrait and Landscape in Page Setup',
          'Resize rectangles to exact dimensions using Format AutoShape -> Size',
          'Use the Clipboard (Ctrl+C / Ctrl+V) to paste items multiple times and rotate text boxes 360°',
        ],
        keyTerms: [
          { term: 'Portrait', definition: 'Page orientation where the paper is vertical and taller than it is wide.', source: 'textbook' },
          { term: 'Landscape', definition: 'Page orientation where the paper is turned sideways and wider than it is tall.', source: 'textbook' },
          { term: 'Clipboard', definition: 'Invisible temporary storage inside the computer’s memory that holds copied text or graphics.', source: 'textbook' },
          { term: 'Free Rotate', definition: 'Toolbar mode that turns white resize handles into green circle handles for 360° rotation.', source: 'textbook' },
        ],
        originalTextbook: {
          summary:
            'Lesson 2-1 guides you through building three custom bookmarks side-by-side on a landscape sheet—practicing exact object sizing, Clipboard duplication, and angled typography.',
          sections: [
            {
              heading: 'Page Orientation & Exact Rectangle Sizing',
              bullets: [
                'In File -> Page Setup, choose Landscape so three 2" x 6" vertical bookmarks fit comfortably side by side.',
                'Double-click a rectangle (or Format -> AutoShape -> Size tab) and type exact dimensions: Height 6", Width 2".',
                'When the pointer becomes a four-headed arrow, drag the object smoothly inside the layout guides.',
              ],
            },
            {
              heading: 'Clipboard, Font Scaling & 360° Free Rotate',
              bullets: [
                'Copy once with Ctrl+C (stored in the invisible Clipboard) and Paste (Ctrl+V) as many times as needed—you do not have to re-copy each time.',
                'Publisher font sizes accept any number from 0.5 up to 999.9 (type directly or pick a preset).',
                'Click Free Rotate on the Standard toolbar: the 8 white handles turn into green circles so you can tilt text boxes at creative angles, and use keyboard Arrow keys for tiny nudges.',
              ],
            },
          ],
          callouts: [
            { type: 'Tip & Trick', text: 'Triple-click any line of text inside a text box to select the entire line in one quick motion.' },
            { type: 'Hint', text: 'Need precision? Tap the keyboard Arrow keys while an object is selected to nudge it a tiny fraction at a time.' },
          ],
        },
        simpleExplanation:
          'Instead of eyeballing sizes with a mouse, pro designers type exact measurements (like 2 inches wide by 6 inches tall), copy once into the computer’s hidden Clipboard memory to duplicate identical cards, and tilt text boxes with green rotate handles for playful angles.',
        additionalNotes: {
          whatItMeans:
            'Precision layout combines mathematical measurements (page orientation, exact inch/pixel dimensions) with expressive typography (custom point sizes and free rotation).',
          whyItMatters:
            'Printed items like bookmarks, tickets, and name cards must share exact sizes so they cut cleanly after printing. The Clipboard eliminates repetitive redrawing.',
          howItWorks:
            'The operating system reserves a memory buffer (Clipboard) holding the last copied vector/text data. Rotation applies a 2D affine transform around the object’s center point.',
          purpose:
            'To equip designers with exact page setup, multi-copy efficiency, and expressive 360° text rotation for print-ready projects.',
          whereItIsUsed:
            'Event badges, multi-up business cards, angled magazine callouts, locker name signs, and classroom flashcards.',
          practicalApplications: [
            'Switching to Landscape orientation whenever a layout needs side-by-side columns or wide timelines.',
            'Typing 144 pt or 18.5 pt directly into font-size fields for exact headline hierarchy.',
            'Nudging rotated labels with arrow keys until spacing looks balanced.',
          ],
        },
        realLifeExamples: [
          {
            title: '3-Up Bookmarks & Locker Nameplate',
            context: 'Print Production',
            description: 'Three 2" x 6" bookmarks share one landscape letter sheet, featuring angled hobby words rotated 15° and -12° so the layout feels dynamic.',
          },
          {
            title: 'Science Fair Award Certificate',
            context: 'School Event Design',
            description: 'Switching to Landscape orientation provides wide horizontal space for decorative borders, a rotated seal, and signature lines.',
          },
        ],
        recommendedAppIds: ['photoshop', 'illustrator', 'canva', 'publisher'],
        bungaIntro: 'Welcome to the Graphic Design Studio! Drag, resize, rotate, and layer objects right on the live Chapter 2 canvas below.',
      },
      {
        id: '2-2',
        number: 'Lesson 2-2',
        title: 'Editing Graphics & Photos',
        subtitle: 'Layering (Bring to Front / Send to Back), cropping handles, grayscale & washout recoloring',
        pdfPages: 'Pages 25–32 (PDF pp. 15–16, 18–19, 40)',
        objectives: [
          'Reorder overlapping objects using Bring to Front and Send to Back',
          'Trim unwanted edges of a photograph using the Crop tool',
          'Apply Grayscale, Washout, and color tint effects via Format Picture',
        ],
        keyTerms: [
          { term: 'Crop', definition: 'To cut out unwanted outer parts of a photograph without shrinking the subject.', source: 'textbook' },
          { term: 'Grayscale', definition: 'Image color mode displaying varying shades of gray (black and white tonal values).', source: 'textbook' },
          { term: 'Washout', definition: 'A lightened, low-contrast version of the original photo ideal for placing behind text.', source: 'textbook' },
          { term: 'Layering', definition: 'Stacking order of overlapping objects controlled with Bring to Front and Send to Back.', source: 'extended' },
        ],
        originalTextbook: {
          summary:
            'Lesson 2-2 transforms plain bookmark shapes into layered visual designs by ordering clip art behind text, cropping full photographs to fit exact frames, and recoloring backgrounds to washout.',
          sections: [
            {
              heading: 'Layering Overlapping Graphics',
              bullets: [
                'Insert clip art images related to your text, then use the Layering dropdown next to Bring to Front on the Standard toolbar.',
                'Choose Send to Back (Alt+Shift+F6) or Bring to Front (Alt+F6), plus Bring Forward / Send Backward so illustrations never cover up readable words.',
                'Filter Clip Art results by checking only Photographs when searching for real photos.',
              ],
            },
            {
              heading: 'Cropping & Recoloring Photographs',
              bullets: [
                'Send a large photo to the back so you can see the outline of your bookmark rectangle underneath.',
                'Click the Crop button on the Picture toolbar: white circle handles turn into thick black lines. Drag the left/right black handles inward to trim away unwanted edges.',
                'Click Format Picture -> Picture tab -> Image control -> Color: switch between Automatic, Grayscale, Washout (lightened), or Recolor shades.',
              ],
            },
          ],
          callouts: [
            { type: 'Important Info', text: 'If you want varying shades of a single color (like soft blue or sepia), click the Recolor button inside the Format Picture dialog box.' },
            { type: 'Hint', text: 'Print bookmarks on sturdy cardstock, cut along the borders, laminate if possible, and punch a hole at the top center for string.' },
          ],
        },
        simpleExplanation:
          'Imagine stacking clear plastic sheets on top of each other: if a photo covers your words, "Send to Back" slides the photo sheet underneath! Cropping acts like digital scissors trimming off extra scenery, and "Washout" softens a photo like a gentle watermark so dark text pops clearly.',
        additionalNotes: {
          whatItMeans:
            'Image editing in publications balances composition (cropping out distractions), depth (z-index layering), and contrast (washout or grayscale toning).',
          whyItMatters:
            'Putting bright, full-contrast text directly over a busy color photo makes words unreadable. Washing out or darkening the image fixes contrast immediately.',
          howItWorks:
            'Non-destructive cropping hides pixels outside a bounding rectangle, while layer ordering assigns each element a z-index stack position from back to front.',
          purpose:
            'To teach how to control foreground-vs-background depth, trim distracting photo edges, and soften backgrounds so overlaid text remains legible.',
          whereItIsUsed:
            'Book covers, magazine feature spreads, social media quote graphics, poster backgrounds, and event flyers.',
          practicalApplications: [
            'Cropping a wide landscape group photo into a vertical bookmark portrait.',
            'Applying Washout to a library photo before layering a poem on top.',
            'Using Grayscale to create a classic vintage newspaper or yearbook look.',
          ],
        },
        realLifeExamples: [
          {
            title: 'Poetry Bookmark with Washout Backdrop',
            context: 'Print & Typography',
            description: 'A nature photograph is cropped to 2" x 6", sent behind the border, recolored to Washout, and topped with a centered serif poem and copyright credit.',
          },
          {
            title: 'Book Fair Flyer Background',
            context: 'Marketing Design',
            description: 'Event organizers layer a lightened Washout photo of bookshelves behind bold event dates so every detail passes readability checks.',
          },
        ],
        recommendedAppIds: ['photoshop', 'illustrator', 'canva'],
        bungaIntro: 'Try the Interactive Photo Cropper & Recolor Studio below—drag crop edges and switch between Original, Grayscale, and Washout!',
      },
    ],
  },
  {
    id: 'ch3',
    number: 3,
    title: 'Editing Pre-Designed Publications',
    themeName: 'Creative Publishing Studio',
    tagline: 'Pastel pink, magenta & cream studio for greeting cards, calendars, color/font schemes, and multi-page websites.',
    openingStory:
      'In 1994, Pizza Hut took the very first online pizza order—sparking the interactive Web we explore every day. Whether designing a folded thank-you card, a monthly calendar, or a multi-page school website, pre-designed publications let you customize colors, fonts, and layouts fast.',
    paletteLabel: 'Pastel Pink · Cream',
    pageBg: 'bg-gradient-to-br from-[#FFD1DC]/90 via-[#FFFDF7] to-[#FEF3C7]/70',
    heroGradient: 'from-[#9D174D] via-[#BE185D] to-[#DB2777]',
    cardSurface: 'bg-white/95',
    cardBorder: 'border-[#FBCFE8]',
    accentBg: 'bg-[#9D174D]',
    accentHoverBg: 'hover:bg-[#831843]',
    accentText: 'text-[#9D174D]',
    softTintBg: 'bg-[#FFD1DC]/45',
    softTintBorder: 'border-[#F4B4C3]',
    softTintText: 'text-[#591A2E]',
    badgeGradient: 'from-[#DB2777] to-[#F59E0B]',
    isDark: false,
    bungaColor: '#9D174D',
    bungaAccent: '#FFFBEB',
    lessons: [
      {
        id: '3-1',
        number: 'Lesson 3-1',
        title: 'Greeting Card Design',
        subtitle: 'Quarter-fold panels, suggested verses, coordinated Color Schemes, and Major/Minor Font Schemes',
        pdfPages: 'Pages 34–37 (PDF p. 13)',
        objectives: [
          'Navigate the four panels of a quarter-fold greeting card (front, inside left, inside right, back)',
          'Customize card layouts and edit suggested verses',
          'Apply unified Color Schemes and Font Schemes (major & minor fonts)',
        ],
        keyTerms: [
          { term: 'Color Scheme', definition: 'A coordinated palette that updates all fill colors and font colors across a publication at once.', source: 'textbook' },
          { term: 'Font Scheme', definition: 'A curated pair of fonts—one major (heading) font and one minor (body) font—designed to work together.', source: 'textbook' },
          { term: 'Quarter-fold card', definition: 'Default greeting card layout printed on one letter-size sheet folded into four panels.', source: 'textbook' },
        ],
        originalTextbook: {
          summary:
            'Lesson 3-1 introduces pre-designed Publications for Print, showing how to turn a thank-you card template into a personalized 4-panel creation using coordinated schemes.',
          sections: [
            {
              heading: '4-Panel Card Structure & Verses',
              bullets: [
                'Open Publications for Print -> Greeting Cards (holiday, birthday, thank you, sympathy, get well, top-fold or side-fold).',
                'Four small paper icons at the bottom of the screen represent the four panels: Front, Inside Left, Inside Right, and Back.',
                'Under Greeting Card Options, pick Full verse and click Select a suggested verse—or click directly inside the text box to write your own personal message.',
              ],
            },
            {
              heading: 'Color Schemes & Font Schemes',
              bullets: [
                'Choosing a Color Scheme automatically updates every matching accent bar, shape fill, and text color throughout the entire card.',
                'Choosing a Font Scheme swaps in two complementary fonts: a Major font for titles/greetings and a Minor font for body verses.',
              ],
            },
          ],
          callouts: [
            { type: 'Important Info', text: 'You are never locked into suggested wording—click any verse text box to customize it for a friend, parent, or teacher.' },
          ],
        },
        simpleExplanation:
          'Pre-designed templates give you a head start so you don’t have to stare at a blank page. Think of a Color Scheme as changing your entire room’s paint palette in one click, and a Font Scheme as a matching outfit of two fonts—one bold headline font and one easy-to-read message font.',
        additionalNotes: {
          whatItMeans:
            'Design systems rely on reusable tokens (color palettes and font pairings) so every panel of a publication feels cohesive rather than randomly mismatched.',
          whyItMatters:
            'Picking five random colors and four different fonts makes cards look cluttered. A Major + Minor Font Scheme creates instant visual harmony.',
          howItWorks:
            'Templates bind theme colors and typography roles to variables. Selecting a new scheme updates all bound text and vector fills across every panel simultaneously.',
          purpose:
            'To show how coordinated Color Schemes and Major/Minor Font Schemes transform templates into personalized, cohesive publications.',
          whereItIsUsed:
            'Greeting cards, thank-you notes, event invitations, brand style guides, and slide deck themes.',
          practicalApplications: [
            'Previewing all 4 quarter-fold panels to confirm inside text aligns properly before duplex printing.',
            'Testing warm vs. cool Color Schemes to match the mood of a celebration or thank-you note.',
          ],
        },
        realLifeExamples: [
          {
            title: 'Science Fair Congratulations Card',
            context: 'School Print Project',
            description: 'Students customize a 4-panel congratulatory card with a school-color scheme and edit the inside-right verse for regional science fair representatives.',
          },
        ],
        recommendedAppIds: ['canva', 'publisher', 'word'],
        bungaIntro: 'Click through all 4 panels of the interactive Greeting Card Studio and test Color & Font Schemes live!',
      },
      {
        id: '3-2',
        number: 'Lesson 3-2',
        title: 'Calendar Publishing',
        subtitle: 'Monthly/yearly date ranges, Schedule of Events, deleting placeholder boxes, and photo cropping',
        pdfPages: 'Pages 38–41 (PDF pp. 20, 41)',
        objectives: [
          'Configure Monthly vs. Yearly calendars and adjust Start/End dates via Change Date Range',
          'Remove unwanted placeholder text boxes using Ctrl+Shift+X and resize the date table',
          'Increase date font sizes and insert a cropped personal photo',
        ],
        keyTerms: [
          { term: 'Schedule of Events', definition: 'Calendar sidebar section listing special dates, goals, or reminders.', source: 'textbook' },
          { term: 'Ctrl + Shift + X', definition: 'Shortcut that deletes a selected text box along with all of its contents.', source: 'textbook' },
          { term: 'Ctrl + A', definition: 'Keyboard shortcut to select all text inside a text box or table cell.', source: 'textbook' },
        ],
        originalTextbook: {
          summary:
            'Lesson 3-2 demonstrates how pre-designed calendars automatically calculate accurate day numbers for any month or year while letting you customize events, font sizes, and photos.',
          sections: [
            {
              heading: 'Calendar Options & Date Ranges',
              bullets: [
                'Choose from 46 full-page and 3 wallet-size calendar designs—with dates already entered accurately.',
                'In the Calendar Options pane, set Landscape orientation, Monthly or Yearly view, and click Change Date Range to pick the upcoming month.',
                'Toggle Schedule of Events -> Include to add a dedicated events column, then customize Publication Designs, Color Schemes, and Font Schemes.',
              ],
            },
            {
              heading: 'Cleaning Up Boxes, Fonts & Personal Photos',
              bullets: [
                'Select unwanted business contact text boxes and hold Ctrl+Shift+X (or Edit -> Delete Object) to remove them, freeing space to enlarge the monthly table.',
                'Select dates and click Increase Font Size on the Formatting toolbar until easy to read.',
                'Use Picture Frame -> Picture from File to insert a personal photo and Crop it cleanly with the Crop button.',
              ],
            },
          ],
          callouts: [
            { type: 'Tip & Trick', text: 'You can also delete an unwanted text box by clicking Edit -> Delete Object from the menu bar.' },
            { type: 'Hint', text: 'A quick way to select all text inside a box or section is holding Ctrl and pressing A.' },
          ],
        },
        simpleExplanation:
          'Making a calendar from scratch means typing 30 numbers into boxes and hoping you picked the right Tuesday! Pre-designed calendars fill in every date automatically so you can focus on adding birthdays, reading goals, big bold date numbers, and your favorite photo.',
        additionalNotes: {
          whatItMeans:
            'Data-driven templates automate repetitive structures (weekdays and leap-year math) while keeping visual styling editable.',
          whyItMatters:
            'Removing unused template placeholders (like fake business phone numbers) is essential so your finished project looks clean and intentional.',
          howItWorks:
            'Date-range generators map a calendar month onto a 7-column grid table, where cell spacing and typography scale proportionally as you drag table handles.',
          purpose:
            'To automate accurate calendar date layouts while customizing events, readable typography, and personal photos.',
          whereItIsUsed:
            'Classroom reading trackers, sports team schedules, family photo calendars, and editorial content planners.',
          practicalApplications: [
            'Adding weekly reading-minute goals inside the Schedule of Events panel.',
            'Enlarging day numbers with Increase Font Size so the calendar is readable from across a room.',
          ],
        },
        realLifeExamples: [
          {
            title: 'Monthly Reading Tracker Calendar',
            context: 'Student Planner',
            description: 'A monthly landscape calendar tracks daily reading minutes, deletes business contact boxes, and places a cropped library photo above the grid.',
          },
        ],
        recommendedAppIds: ['canva', 'publisher', 'word'],
        bungaIntro: 'Experiment with the Interactive Monthly Calendar below—toggle events, resize fonts, and swap photos!',
      },
      {
        id: '3-3',
        number: 'Lesson 3-3',
        title: 'Web Site Builder',
        subtitle: 'Easy Web Site Builder, vertical & bottom navigation bars, synced site logos, and Web Page Preview',
        pdfPages: 'Pages 42–48 (PDF pp. 17, 21, 27)',
        objectives: [
          'Plan multi-page website goals using Easy Web Site Builder',
          'Explain how vertical and bottom navigation bars group hyperlinks across pages',
          'Update a shared logo across all pages and test the site with Web Page Preview',
        ],
        keyTerms: [
          { term: 'Navigation bar', definition: 'A grouped set of hyperlinks allowing visitors to jump between pages on a website or external destinations.', source: 'textbook' },
          { term: 'Web Page Preview', definition: 'Toolbar button that opens your publication in a browser view to test how it looks on the Internet.', source: 'textbook' },
          { term: 'Shared Logo', definition: 'A site emblem that automatically updates across every linked page when edited.', source: 'textbook' },
        ],
        originalTextbook: {
          summary:
            'Lesson 3-3 puts you in the role of Web master for a school Business/Computer Department—creating linked pages, adding navigation bars, syncing a mascot logo, and previewing the live site.',
          sections: [
            {
              heading: 'Building & Linking Web Pages',
              bullets: [
                'Open Web Sites and E-mail -> Easy Web Site Builder and check goals: Projects/Activities list, Employee info, and Links to other pages.',
                'Four page icons appear at the bottom—just like the 4 panels of a greeting card—representing linked Web pages.',
                'Under Web Site Options, display both a Vertical and Bottom navigation bar so visitors can navigate easily.',
              ],
            },
            {
              heading: 'Synced Logos & Browser Preview',
              bullets: [
                'Edit Business Name, Tag Line, Projects List, Employee List, and Related Links with helpful computing websites.',
                'Click the logo’s wand button -> Logo Options -> Inserted picture -> Choose picture to insert your school mascot. Click each page tab and notice the logo updated on ALL pages automatically!',
                'Click Web Page Preview on the Web Tools toolbar to see how the website looks on the Internet.',
              ],
            },
          ],
          callouts: [
            { type: 'Hint', text: 'Want an animated GIF in Clip Art? Uncheck all media types except Movies in the search filter.' },
          ],
        },
        simpleExplanation:
          'A website is like a digital brochure where every page connects through clickable buttons called a navigation bar. Instead of copying your school logo onto 5 different pages one by one, updating the master logo changes it everywhere automatically!',
        additionalNotes: {
          whatItMeans:
            'Web design relies on consistent navigation architecture and reusable global elements (headers, logos, footers) so visitors never get lost.',
          whyItMatters:
            'Clear navigation bars and consistent page layouts separate usable websites from confusing ones—especially when jumping between Home, Projects, Staff, and Links.',
          howItWorks:
            'Shared master components link multiple HTML pages to one central header/logo asset and relative hyperlinks.',
          purpose:
            'To introduce multi-page web structure, clear navigation bars, synced site branding, and live browser testing.',
          whereItIsUsed:
            'School department portals, student project portfolios, club websites, and small-business landing pages.',
          practicalApplications: [
            'Testing every hyperlink in Web Page Preview before publishing.',
            'Using both top/vertical and bottom navigation bars on content-heavy pages.',
          ],
        },
        realLifeExamples: [
          {
            title: 'Ancient Civilization History Site',
            context: 'Cross-Curricular Web Project',
            description: 'Students link a homepage to pages on architecture, daily life, and maps using a unified navigation bar and school emblem.',
          },
        ],
        recommendedAppIds: ['figma', 'canva', 'publisher', 'word'],
        bungaIntro: 'Try the Interactive Web Site Builder below—switch layouts, update the synced logo, and click navigation links!',
      },
    ],
  },
  {
    id: 'ch4',
    number: 4,
    title: 'Introduction to Video Editing Software',
    themeName: 'Video Editing Lab',
    tagline: 'Sky blue, turquoise & deep navy editing suite for Movie Maker panes, collections, storyboard, timeline, and copyright rules.',
    openingStory:
      'Have you ever thought about what goes into a 30-second Super Bowl commercial? Beyond the $2.5 million airtime, crews shoot clips, capture photos, record sound, and assemble everything inside video editing software.',
    paletteLabel: 'Pastel Baby Blue · Soft Turquoise',
    pageBg: 'bg-gradient-to-br from-[#E0F2FE] via-[#F2FCFD] to-[#CCFBF1]/90',
    heroGradient: 'from-[#0369A1] via-[#0E7490] to-[#0D9488]',
    cardSurface: 'bg-white/95',
    cardBorder: 'border-[#7DD3FC]/70',
    accentBg: 'bg-[#0E7490]',
    accentHoverBg: 'hover:bg-[#155E75]',
    accentText: 'text-[#0E7490]',
    softTintBg: 'bg-[#E0F7FA]/85',
    softTintBorder: 'border-[#99F6E4]',
    softTintText: 'text-[#0C4A6E]',
    badgeGradient: 'from-[#0284C7] to-[#14B8A6]',
    isDark: false,
    bungaColor: '#0E7490',
    bungaAccent: '#CCFBF1',
    lessons: [
      {
        id: '4-1',
        number: 'Lesson 4-1',
        title: 'Parts of the Video Editing Window',
        subtitle: 'Movie Tasks pane, Collections pane, Preview monitor, Storyboard vs. Timeline tracks',
        pdfPages: 'Pages 50–53 (PDF pp. 23, 25, 31)',
        objectives: [
          'Identify the split panes of Windows Movie Maker (Tasks/Collections, Center Contents, Preview Monitor, Storyboard/Timeline)',
          'Distinguish between the three Movie Tasks stages: Capture Video, Edit Movie, Finish Movie',
          'Compare Storyboard view with the expanded multi-track Timeline',
        ],
        keyTerms: [
          { term: 'Storyboard', definition: 'A rough-draft visual sequence showing video/photo scene order in large boxes and transitions in small boxes.', source: 'textbook' },
          { term: 'Timeline', definition: 'Track-based view showing exact timings for Video, Transition, Audio, Audio/Music, and Title Overlay.', source: 'textbook' },
          { term: 'Movie Tasks pane', definition: 'Step-by-step guide pane grouped into 1. Capture Video, 2. Edit Movie, and 3. Finish Movie.', source: 'textbook' },
          { term: 'Collections pane', definition: 'Library view storing imported video clips, photos, audio files, video effects, and transitions.', source: 'textbook' },
        ],
        originalTextbook: {
          summary:
            'Lesson 4-1 introduces Windows Movie Maker’s multi-pane studio interface, designed so you can browse media, preview playback, and arrange scenes all on one screen.',
          sections: [
            {
              heading: 'Window Panes & Single Toolbar',
              bullets: [
                'Unlike Microsoft Publisher, Windows Movie Maker has only ONE toolbar (New Project, Open, Save, Undo, Redo, Tasks, Collections, and folder controls), plus Title Bar and Menu Bar.',
                'Click Tasks to view the 3-step Movie Tasks pane (1. Capture Video, 2. Edit Movie, 3. Finish Movie). Click Collections to view folders of clips, effects, and transitions.',
                'The right side features the Preview Monitor where clips and finished sequences play back.',
              ],
            },
            {
              heading: 'Storyboard vs. Timeline',
              bullets: [
                'Storyboard displays big boxes for video clips or photos and small boxes between them for transitions—ideal for planning scene sequence.',
                'Click Show Timeline to switch to a time-ruler view. Click the "+" sign next to Video to expand all five tracks: Video, Transition, Audio, Audio/Music, and Title Overlay.',
              ],
            },
          ],
          callouts: [
            { type: 'Important Info', text: 'Hover over any Movie Maker toolbar button to reveal a ScreenTip telling you the exact name of that tool.' },
          ],
        },
        simpleExplanation:
          'Think of a video editor like a movie director’s desk: on the left is your supply closet (Collections) or checklist (Movie Tasks), on the right is a mini TV screen (Preview Monitor), and across the bottom is either your comic-strip Storyboard or your stopwatch Timeline!',
        additionalNotes: {
          whatItMeans:
            'Non-linear video editing (NLE) splits the screen into media management, playback preview, and timeline assembly so you can rearrange scenes without re-recording.',
          whyItMatters:
            'Knowing when to use Storyboard (reordering scenes) versus Timeline (trimming durations and layering music) speeds up editing dramatically.',
          howItWorks:
            'The Timeline maps horizontal distance to time (HH:MM:SS.FF), stacking Video, Audio, and Title Overlay tracks vertically so multiple layers play simultaneously.',
          purpose:
            'To orient beginners inside a video editor so they know where media lives, where playback appears, and how tracks stack over time.',
          whereItIsUsed:
            'School documentaries, YouTube tutorials, book trailers, family event recaps, and film trailers.',
          practicalApplications: [
            'Using Storyboard first to lay out clip order, then clicking "+" on the Timeline to line up background music.',
            'Using Movie Tasks 1 -> 2 -> 3 as a production checklist from raw clips to final export.',
          ],
        },
        realLifeExamples: [
          {
            title: '30-Second Commercial Production',
            context: 'Broadcast Advertising',
            description: 'Editors assemble raw camera clips in Collections, sequence the visual hook on the Storyboard, and sync music and narration on Timeline tracks.',
          },
        ],
        recommendedAppIds: ['capcut', 'premiere', 'davinci', 'moviemaker'],
        bungaIntro: 'Welcome to the Video Editing Lab! Toggle Storyboard vs. Timeline and click every track in the Chapter 4 editor below.',
      },
      {
        id: '4-2',
        number: 'Lesson 4-2',
        title: 'Adding Elements & Copyright',
        subtitle: 'Importing video clips, organizing Pictures & Audio collections, and the 30s / 10% copyright rule',
        pdfPages: 'Pages 54–56 (PDF pp. 29, 32)',
        objectives: [
          'Define a video clip and import video files into Movie Maker',
          'Create separate Collections folders for Pictures and Audio',
          'Apply the 30-second or 10% fair-use copyright rule for music',
        ],
        keyTerms: [
          { term: 'Clip', definition: 'A small section of video created each time the camera starts and stops recording (or when a file is segmented).', source: 'textbook' },
          { term: 'Collections folder', definition: 'Dedicated folder inside the Collections pane used to keep photos, audio, and video organized separately.', source: 'textbook' },
          { term: 'Fair-Use Music Rule', definition: 'Copyright guideline allowing only 30 seconds or 10% of a copyrighted song (whichever is less) without permission.', source: 'textbook' },
        ],
        originalTextbook: {
          summary:
            'Lesson 4-2 explains how to gather all building blocks—video clips, still photos, and music—into clean, organized Collections before building the movie.',
          sections: [
            {
              heading: 'Importing Video Clips & Organizing Folders',
              bullets: [
                'In Capture Video, click Import video to load files from disk (or Capture from video device for live camera feeds). Movie Maker breaks video into separate clips.',
                'Double-click any clip to preview it, and press Ctrl+S frequently to save your project.',
                'Right-click Collections -> New Collection to create separate folders named Pictures and Audio so assets never mix into one messy folder.',
              ],
            },
            {
              heading: 'Importing Pictures, Audio & Copyright Ethics',
              bullets: [
                'Select the Pictures collection before clicking Import pictures; select the Audio collection before clicking Import audio or music.',
                'Always credit websites where Internet photos were found.',
                'Copyright Law Hint: Only 30 seconds or 10% of a copyrighted song—whichever is less—may be used in a multimedia project without the author’s permission.',
              ],
            },
          ],
          callouts: [
            { type: 'Hint', text: 'Copyright law allows only 30 seconds or 10% of a song—whichever is less—to be inserted without requesting permission.' },
            { type: 'Tip & Trick', text: 'Press Ctrl+S often to save your project file (like "Movie Maker 4.2-Clips") as you import new assets.' },
          ],
        },
        simpleExplanation:
          'Before cooking, chefs sort ingredients into separate bowls. In video editing, you sort Videos, Pictures, and Audio into separate Collections folders—and remember the copyright rule: for a 3-minute (180s) song, 10% is 18 seconds, which is less than 30 seconds, so 18 seconds is your limit!',
        additionalNotes: {
          whatItMeans:
            'Media organization ("bins" in pro software) and copyright compliance are foundational habits for every digital creator.',
          whyItMatters:
            'Mixing 40 photos and 20 video clips in one folder slows down editing, while ignoring copyright can get student projects muted or flagged online.',
          howItWorks:
            'Video projects reference file paths rather than duplicating huge video files inside the project save file, so keeping organized folders ensures links never break.',
          purpose:
            'To build clean media organization habits and teach creators how to obey fair-use music duration rules responsibly.',
          whereItIsUsed:
            'Documentary editing, school open-house family slideshows, podcast video intros, and museum kiosks.',
          practicalApplications: [
            'Calculating min(30s, 10% of song length) before trimming background music.',
            'Creating dedicated "Video", "Photos", and "Music" bins inside CapCut or Premiere Pro.',
          ],
        },
        realLifeExamples: [
          {
            title: 'My Family Open-House Project',
            context: 'Classroom Showcase',
            description: 'A student creates a "My Family" collection, separates scanned childhood photos from interview clips, and credits a royalty-free song.',
          },
        ],
        recommendedAppIds: ['capcut', 'premiere', 'davinci', 'audacity'],
        bungaIntro: 'Try the Copyright 30s / 10% Rule Calculator inside our Chapter 4 studio to see exact limits for any song length!',
      },
      {
        id: '4-3',
        number: 'Lesson 4-3',
        title: 'Placing Video Clips & Pictures',
        subtitle: 'Drag-and-drop storyboard sequencing, effect star shortcuts, Rewind Storyboard, and Play preview',
        pdfPages: 'Pages 57–61 (PDF pp. 28–30)',
        objectives: [
          'Place video clips onto the Storyboard in narrative order',
          'Insert still photographs between video clips on the Storyboard',
          'Use Rewind Storyboard and Play Storyboard to review pacing',
        ],
        keyTerms: [
          { term: 'Effect Star', definition: 'Small star icon in the bottom-left corner of a storyboard clip acting as a shortcut to video effects.', source: 'textbook' },
          { term: 'Rewind Storyboard', definition: 'Button on the storyboard pane that jumps playback immediately back to the start of the movie.', source: 'textbook' },
          { term: 'Play Storyboard', definition: 'Button that previews the entire assembled sequence in the Preview monitor.', source: 'textbook' },
        ],
        originalTextbook: {
          summary:
            'Lesson 4-3 brings your Collections onto the Storyboard, alternating video clips and still photographs to build a smooth visual story and previewing it from the start.',
          sections: [
            {
              heading: 'Sequencing Video Clips',
              bullets: [
                'Switch to Storyboard view and drag video clips from Collections into the large storyboard boxes in your chosen story order (e.g., Clip 5, 2, 3, 4, 1).',
                'Each placed clip displays a small outline star in the bottom-left corner as a shortcut for adding video effects later.',
                'Click Rewind Storyboard to jump back to frame zero, then click Play Storyboard to watch the full rough cut.',
              ],
            },
            {
              heading: 'Interweaving Still Pictures',
              bullets: [
                'Open the Pictures collection and drag photos directly between video clips on the storyboard.',
                'Movie Maker automatically shifts later clips to the right to make room—no manual deleting required.',
                'You will still hear original clip audio during this rough cut; audio levels get balanced in Chapter 5.',
              ],
            },
          ],
          callouts: [
            { type: 'Tip & Trick', text: 'You can play the movie using either the Play Storyboard button or the Play button right under the Preview pane.' },
            { type: 'Hint', text: 'Use the horizontal scroll bar below the storyboard to reveal later clip slots.' },
          ],
        },
        simpleExplanation:
          'Dragging clips and photos onto the Storyboard is like snapping train cars together! If you drop a photo between two video clips, the train automatically slides open to fit it in cleanly, and Rewind lets you watch from the very first second.',
        additionalNotes: {
          whatItMeans:
            'Rough-cut assembly focuses purely on storytelling order and pacing—deciding which shot opens, where reaction photos fit, and how scenes flow.',
          whyItMatters:
            'Reviewing from the beginning with Rewind Storyboard reveals abrupt jumps or misplaced scenes before you spend time polishing transitions and titles.',
          howItWorks:
            'Ripple insertion shifts downstream clips forward by the duration of the inserted photo or video clip.',
          purpose:
            'To assemble an engaging narrative order by mixing live video clips with still photographs and previewing the rough cut.',
          whereItIsUsed:
            'Language Arts book trailers, Science field-trip recaps, Social Studies timelines, and sports highlight reels.',
          practicalApplications: [
            'Alternating live-action video clips with labeled still photos to illustrate key facts.',
            'Reordering storyboard cards to test a stronger opening hook.',
          ],
        },
        realLifeExamples: [
          {
            title: 'Field Trip Science Documentary',
            context: 'School Video Project',
            description: 'Students interleave pond-water microscope photos between short student interview clips so viewers see both the explanation and close-up evidence.',
          },
        ],
        recommendedAppIds: ['capcut', 'premiere', 'davinci', 'moviemaker'],
        bungaIntro: 'Arrange and preview clips in the Chapter 4 Video Studio below—watch how pictures slot between video clips!',
      },
    ],
  },
  {
    id: 'ch5',
    number: 5,
    title: 'Completing the Video',
    themeName: 'Digital Film Studio',
    tagline: 'Dark purple, electric blue & pink post-production suite for splitting, effects, transitions, audio mixing & credits.',
    openingStory:
      'When MTV, VH-1, and CMT launched music videos in the 1980s, editing effects, crisp transitions, synchronized soundtracks, and bold titles turned simple songs into unforgettable visual stories. Now it is time to finish your movie!',
    paletteLabel: 'Pastel Lilac · Pastel Rose',
    pageBg: 'bg-gradient-to-br from-[#F3E8FF] via-[#FFF6FA] to-[#FFE4EC]',
    heroGradient: 'from-[#7E22CE] via-[#A855F7] to-[#DB2777]',
    cardSurface: 'bg-white/95',
    cardBorder: 'border-[#E9D5FF]',
    accentBg: 'bg-[#7E22CE]',
    accentHoverBg: 'hover:bg-[#6B21A8]',
    accentText: 'text-[#7E22CE]',
    softTintBg: 'bg-[#F3E8FF]/80',
    softTintBorder: 'border-[#E9D5FF]',
    softTintText: 'text-[#581C87]',
    badgeGradient: 'from-[#A855F7] to-[#F472B6]',
    isDark: false,
    bungaColor: '#7E22CE',
    bungaAccent: '#FFE4EC',
    lessons: [
      {
        id: '5-1',
        number: 'Lesson 5-1',
        title: 'Editing the Video: Splits, Effects & Transitions',
        subtitle: 'Frame-by-frame splitting, blue effect stars, Slow Down Half, Fade In/Out, and 60 transitions',
        pdfPages: 'Pages 64–67 (PDF pp. 22, 24)',
        objectives: [
          'Use Next Frame and Split to trim unwanted footage from a clip',
          'Apply Video Effects (Slow Down Half, Ease In, Fade In/Out) and recognize the blue star indicator',
          'Drag Video Transitions (Circle, Fan In) between adjacent clips and preview them',
        ],
        keyTerms: [
          { term: 'Splitting', definition: 'Cutting a piece of video into two or more separate clips at a chosen frame.', source: 'textbook' },
          { term: 'Video effect', definition: 'Determines how a single video clip, picture, or text is displayed (e.g., Slow Down Half, Fade In, Ease In).', source: 'textbook' },
          { term: 'Transition', definition: 'Controls how the movie plays from one video clip or picture into the next.', source: 'textbook' },
          { term: 'Blue Star', definition: 'Visual badge in the bottom-left corner of a clip showing a video effect has been applied.', source: 'textbook' },
        ],
        originalTextbook: {
          summary:
            'Lesson 5-1 polishes the rough cut—trimming out mistakes frame-by-frame, slowing down fast action with video effects, and bridging scenes with smooth transitions.',
          sections: [
            {
              heading: 'Splitting & Deleting Unwanted Footage',
              bullets: [
                'Click a clip to load it in the Preview pane, then click Next Frame to step forward one frame at a time until the exact cut point (e.g., 0:00:26.73).',
                'Click the Split button on the preview pane to cut the clip in two, then select the unwanted piece and press Delete (or right-click -> Delete).',
              ],
            },
            {
              heading: 'Video Effects & Transitions',
              bullets: [
                'Under Edit Movie -> View video effects, drag effects like Ease In, Slow Down, Half, Fade In, From Black, and Fade Out, To Black onto storyboard clips.',
                'When an effect is added, the clip’s bottom-left star turns blue (two blue stars appear when two effects are stacked!).',
                'Under Edit Movie -> View video transitions, choose from 60 transitions (such as Circle or Fan In) and drag them into the small transition boxes between clips.',
              ],
            },
          ],
          callouts: [
            { type: 'Important Info', text: 'If two effects are added to the same clip (like Slow Down, Half + Fade Out, To Black), two small blue stars appear in the corner!' },
            { type: 'Tip & Trick', text: 'You can also right-click any unwanted clip on the storyboard and choose Delete.' },
          ],
        },
        simpleExplanation:
          'Splitting is like using precision scissors on one single video frame to snip out a stumble. An Effect changes how ONE clip behaves (slow-motion or fading from black), while a Transition is the doorway style connecting TWO clips together (like a Circle wipe or Fan In)!',
        additionalNotes: {
          whatItMeans:
            'Post-production pacing relies on clean cuts (splitting), intra-clip styling (effects), and inter-clip continuity (transitions).',
          whyItMatters:
            'Professional editors never leave camera shake or dead air at the start of a clip, and they use Fade In / Fade Out to signal smooth beginnings and endings.',
          howItWorks:
            'Effects modify frame timing or luminance per clip, whereas transitions blend overlapping tail frames of Clip A with head frames of Clip B.',
          purpose:
            'To transform raw footage into a polished film by removing mistakes frame-by-frame, pacing motion with effects, and bridging scenes smoothly.',
          whereItIsUsed:
            'Music videos, short films, highlight reels, product demos, and YouTube storytelling.',
          practicalApplications: [
            'Advancing frame-by-frame to cut right before a speaker begins talking.',
            'Using Slow Down, Half on fast action (like jumping or crawling) so viewers see details clearly.',
          ],
        },
        realLifeExamples: [
          {
            title: 'Park Adventure Short Film',
            context: 'Student Post-Production',
            description: 'An editor splits off 26 seconds of shaky footage, slows down a tunnel clip to half-speed, fades in from black at the start, and connects scenes with Circle and Fan In transitions.',
          },
        ],
        recommendedAppIds: ['capcut', 'premiere', 'davinci', 'audacity'],
        bungaIntro: 'Welcome to the Digital Film Studio! Step frame-by-frame, split the clip, test live transitions, and watch the blue star light up!',
      },
      {
        id: '5-2',
        number: 'Lesson 5-2',
        title: 'Adding Sounds, Text & Exporting',
        subtitle: 'Cropping music with the red two-headed arrow, Set Audio Levels, Titles & Credits, and Finish Movie',
        pdfPages: 'Pages 68–74 (PDF pp. 33, 35–37)',
        objectives: [
          'Place music on the Timeline Audio/Music track and trim its end using the red two-headed arrow',
          'Balance camera audio vs. background music using Set Audio Levels',
          'Add animated opening Titles, closing Credits, and export the completed movie',
        ],
        keyTerms: [
          { term: 'Credits', definition: 'Lines of text at the end of a movie indicating the people responsible for creating the production.', source: 'textbook' },
          { term: 'Set Audio Levels', definition: 'Slider control balancing volume between original Audio from video and the imported Audio/Music track.', source: 'textbook' },
          { term: 'Finish Movie', definition: 'Final export stage saving the movie to Computer, CD, E-mail, Web, or DV camera.', source: 'textbook' },
        ],
        originalTextbook: {
          summary:
            'Lesson 5-2 completes the production by adding Beethoven’s Symphony No. 9 on the Timeline, cropping the song to fit, silencing noisy camera audio, styling titles and credits, and rendering the final movie.',
          sections: [
            {
              heading: 'Adding & Trimming Audio + Audio Levels',
              bullets: [
                'Switch to Timeline, expand Video (+), and drag your audio file onto the Audio/Music track near 0:00:00.',
                'Scroll to the end of the music clip until the pointer turns into a red two-headed arrow, then drag left to crop it (e.g., to 0:01:00.00, leaving extra space for credits).',
                'Click Set Audio Levels and drag the slider all the way right toward Audio/Music if you want to mute background noise from the video clips.',
              ],
            },
            {
              heading: 'Titles, Credits & Saving the Completed Movie',
              bullets: [
                'Click Make titles or credits -> Add title at the beginning of the movie. Customize animation (Moving Titles, Layered), font, size, and color—never stuck at Times New Roman 12!',
                'Choose Add credits at the end of the movie to list directors, editors, and music credits.',
                'Under 3. Finish Movie, choose Save to my computer (or Save to CD, Send in e-mail, Send to the Web, Send to DV camera) with Best quality for playback.',
              ],
            },
          ],
          callouts: [
            { type: 'Tip & Trick', text: 'Leave a few extra seconds at the end of your trimmed music track so the music finishes gracefully underneath your closing credits.' },
            { type: 'Important Info', text: 'Saving the completed movie renders a playable video file (unlike a project file) so anyone can watch it in a media player.' },
          ],
        },
        simpleExplanation:
          'This final polish turns an edit into a real film: you trim the song’s tail so it ends right with your movie, slide the audio mixer so music isn’t drowned out by wind noise, stamp an animated title at the start and rolling credits at the end, and export one shareable video file!',
        additionalNotes: {
          whatItMeans:
            'Audio mixing, typographic motion titles, and final encoding/exporting turn separate timeline tracks into one unified self-contained movie file.',
          whyItMatters:
            'A project file (.MSWMM / .prproj) only remembers edits on your own computer; exporting ("Finish Movie") renders a universal video everyone can play.',
          howItWorks:
            'The audio mixer multiplies gain across Audio and Music tracks, while the renderer flattens video frames, transitions, titles, and mixed audio into a single encoded stream.',
          purpose:
            'To balance narration and music tracks, credit contributors with animated titles, and export a universal video anyone can watch.',
          whereItIsUsed:
            'Film festival submissions, school graduation videos, music videos, online courses, and social reels.',
          practicalApplications: [
            'Balancing dialogue at 80% and background music at 20% using audio levels.',
            'Exporting in high-quality MP4/WMV for classroom playback and sharing.',
          ],
        },
        realLifeExamples: [
          {
            title: 'School Cultural Showcase Movie',
            context: 'Final Export',
            description: 'Students trim a school anthem to 60 seconds, fade out wind audio from camcorder clips, add animated opening titles and student crew credits, and export for family night.',
          },
        ],
        recommendedAppIds: ['capcut', 'premiere', 'davinci', 'audacity'],
        bungaIntro: 'Test the Audio Levels Mixer, trim the music clip, customize your opening title & credits, and export your film below!',
      },
    ],
  },
];
