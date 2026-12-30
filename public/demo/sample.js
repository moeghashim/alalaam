/* Trial copy only: what the public pages look like after changes in the admin area. */
window.BOOKS = window.BOOKS.map((b) => ({ ...b, cs: Array.from({ length: b.c[1] - b.c[0] + 1 }, (_, k) => b.c[0] + k) }));
Object.assign(window.BOOKS[0], { cs: [2, 3, 4, 5, 9, 12, 13] });
window.BOOKS.push({ cs: Array.from({ length: 15 }, (_, k) => k + 1).filter((k) => k !== 15), ar: 'كتاب تجريبي أول', en: 'Trial book one', by: ['Trial author', 'مؤلف تجريبي'], d: 1396, on: ['Many groups', 'فئات كثيرة'] }, { cs: [], ar: 'كتاب تجريبي ثان', en: '', by: ['', ''], d: null, on: ['', ''] });
