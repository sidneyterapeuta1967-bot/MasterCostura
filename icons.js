const paths={
scissors:'M8.5 8.5 21 21M8.5 15.5 21 3M6 2a4 4 0 1 0 .01 0M6 14a4 4 0 1 0 .01 0',
book:'M12 6Q8 3 2 5v15q6-2 10 1 4-3 10-1V5q-6-2-10 1v15',
house:'M3 10 12 3l9 7v10H15v-7H9v7H3Z',
chart:'M4 20V10h4v10zm7 0V4h4v16zm7 0v-7h4v7z',
award:'M12 2a7 7 0 1 0 .01 0M8 15l-1 7 5-3 5 3-1-7M10 9l1.5 1.5L14 8',
save:'M4 3h13l4 4v14H3V3ZM8 3v6h8V3M7 21v-8h10v8',
voice:'M3 9h4l5-5v16l-5-5H3ZM16 8q4 4 0 8M19 5q7 7 0 14',
mute:'M3 9h4l5-5v16l-5-5H3ZM16 9l6 6m0-6-6 6',
expand:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
up:'M12 20V4m-7 7 7-7 7 7',
stitch:'M2 7h4m4 0h4m4 0h4M2 16h4m4 0h4m4 0h4',
target:'M12 2a10 10 0 1 0 .01 0M12 6a6 6 0 1 0 .01 0M12 11a1 1 0 1 0 .01 0',
reset:'M3 4v6h6M3 10a9 9 0 1 1 2 8',
bulb:'M9 18c0-4-4-4-4-9a7 7 0 1 1 14 0c0 5-4 5-4 9ZM10 22h4',
close:'M6 6l12 12m0-12L6 18',
circle:'M12 2a10 10 0 1 0 .01 0',
check:'M12 2a10 10 0 1 0 .01 0M7 12l4 4 6-7',
play:'M6 4Q6 2 8 3L21 11Q22 12 21 13L8 21Q6 22 6 20Z'
}
const icon=name=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+paths[name]+'"/></svg>'
document.querySelectorAll('[data-i]').forEach(i=>i.innerHTML=icon(i.dataset.i))
