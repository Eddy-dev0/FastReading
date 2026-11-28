// Hyphen v1.14.1; German pattern data split for reliable static hosting.
import createHyphenator from '../engine.js';
import p0 from './part-0.js';
import p1 from './part-1.js';
import p2 from './part-2.js';
import p3 from './part-3.js';
import p4 from './part-4.js';
import p5 from './part-5.js';
import p6 from './part-6.js';
import p7 from './part-7.js';
import p8 from './part-8.js';
import p9 from './part-9.js';
const patterns = JSON.parse([p0,p1,p2,p3,p4,p5,p6,p7,p8,p9].join(''));
export const hyphenateSync = createHyphenator(patterns);
