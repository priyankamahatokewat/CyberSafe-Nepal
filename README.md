# CyberSafe Nepal
A static, beginner-level cybersecurity awareness website focused on Nepal.

## Features
Seven pages, dark/light theme, mobile menu, 3D CSS/SVG shield, Read More lessons, 15-question quiz with best and previous score, safety guides, Nepal scam awareness, validated feedback form.

## Technologies
HTML5, CSS3, vanilla JavaScript, SVG, LocalStorage. No libraries or build step.

## Folder structure
    index, about, learn, safety-tips, quiz, nepal-awareness, contact (.html)
    css/style.css
    js/main.js  quiz.js  contact.js
    assets/icons/favicon.svg
    assets/illustrations/shield.svg
    README.md  TESTING.md  .nojekyll

## Install and run
Unzip, open the folder and double-click `index.html`. Nothing to install.

## Customize and update
- Text: edit the matching `.html` file in any text editor. The header and footer are repeated in all seven pages, so change them in each.
- Colors: edit the variables at the top of `css/style.css` (`:root` is dark, `[data-theme=light]` is light).
- Quiz: edit the `Q` list in `js/quiz.js` (question, options, correct position starting at 0, explanation).

## Themes
Use the button in the top bar. The choice is saved in your browser.

`.nojekyll` is a hidden file. If it did not upload, use Add file > Create new file and name it `.nojekyll`.

## Known limitations
- The contact form does not send or store messages. Real delivery needs a form service or backend.
- Scores and theme stay in one browser only. Some browsers may not keep them for files opened from disk.
- Quiz answers are visible in the source code.
- English only. Police contacts may change; confirm at https://cyberbureau.nepalpolice.gov.np/

## Future improvements
Nepali language, more quiz questions, a connected form service, offline support.
