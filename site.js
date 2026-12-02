"use strict";
const names={"macos-arm64":"Mac · Apple silicon","macos-x64":"Mac · Intel","windows-x64":"Windows · x64","windows-arm64":"Windows · ARM64"};
const buttons=[...document.querySelectorAll("[data-platform]")],selection=document.getElementById("selection");
for(const b of buttons)b.addEventListener("click",()=>{if(!Object.hasOwn(names,b.dataset.platform))return;for(const other of buttons)other.setAttribute("aria-pressed",String(other===b));selection.textContent="Selected: "+names[b.dataset.platform];});
