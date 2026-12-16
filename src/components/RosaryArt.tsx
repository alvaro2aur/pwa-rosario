import { memo } from 'react';
import { circlePath, geometry } from '../lib/geometry';

const ALL_BEADS = [
  circlePath(geometry.openingOurFather, 9),
  ...geometry.openingHails.map((at) => circlePath(at, 7)),
  ...geometry.separators.slice(1).map((at) => circlePath(at, 7.5)),
  ...geometry.hails.flat().map((at) => circlePath(at, 5.5)),
].join('');

export const Virgin = memo(() => (
  <>
    <circle cx="200" cy="172" r="56" fill="none" stroke="#c59a45" strokeWidth="2" />
    <path d="M200 128C166 128 150 158 149 192C148 232 134 276 118 322C145 334 255 334 282 322C266 276 252 232 251 192C250 158 234 128 200 128Z" fill="#35529f" />
    <path d="M178 226C172 258 162 296 158 328C182 332 218 332 242 328C238 296 228 258 222 226Z" fill="#e9e4da" />
    <path d="M200 144C176 144 167 164 168 188C169 214 184 232 200 232C216 232 231 214 232 188C233 164 224 144 200 144Z" fill="#f5f1e8" />
    <ellipse cx="200" cy="190" rx="24" ry="31" fill="#e8bd9c" />
    <path d="M176 183C180 164 192 156 202 157C214 158 222 168 224 183C212 180 205 173 201 166C195 175 187 181 176 183Z" fill="#6b4534" />
    <path d="M186 192q5 4 10 0M205 192q5 4 10 0M194 209q6 4 12 0" fill="none" stroke="#6b4534" strokeWidth="1.6" strokeLinecap="round" />
    <path d="M200 240C192 250 186 266 188 278L200 284L212 278C214 266 208 250 200 240ZM200 244V282" fill="#e8bd9c" stroke="#a9765a" strokeWidth="1.2" strokeLinejoin="round" />
  </>
));

/** Hilo, cuentas, medalla y cruz. */
export const RosaryArt = memo(() => (
  <>
    <path d={geometry.thread} fill="none" stroke="var(--thread)" strokeWidth="1.3" />
    <path d={ALL_BEADS} fill="var(--bg)" stroke="var(--accent)" strokeWidth="1.5" />
    <circle cx={geometry.medal[0]} cy={geometry.medal[1]} r="11" fill="var(--bg)" stroke="#c59a45" strokeWidth="2.5" />
    <path d="M196 590h8v14h14v8h-14v34h-8v-34h-14v-8h14Z" fill="#c59a45" />
  </>
));
