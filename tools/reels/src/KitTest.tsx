// @ts-nocheck
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Char, Desk, Chair, Laptop, DeskPhone, Mug, Plant, WallClock, WindowCity, Shelf, Cabinet, Paper, Room, POSES, SKINS, Magnifier, Phone, BlackBox, Plane, Cloud, Term, Sticker, Say, Folder, Trophy} from './storyKit';
import {GOLD_LT, INK} from './brand';
export const KitTest: React.FC = () => (
  <AbsoluteFill>
    <Room>
      <WindowCity x={780} y={260} />
      <Shelf x={250} y={420} />
      <WallClock x={540} y={300} />
      <Cabinet x={940} y={1250} open={1} labels={['INV-1', 'INV-2', 'INV-3']} />
      <Chair x={300} y={1300} />
      <Char x={300} y={1290} seed="a" hair="short" beard skin={SKINS[1]} shirt="#fff" jacket="#2E3B55" tie={GOLD_LT} mood="happy" pose={POSES.type} seated />
      <Desk x={330} y={1420} w={560} h={330} />
      <Laptop x={300} y={1084} s={1} />
      <Mug x={500} y={1084} />
      <DeskPhone x={150} y={1084} ring />
      <Char x={700} y={1700} seed="b" hair="hijab" hijabC="#7D5BA6" skin={SKINS[0]} shirt="#E9D7F7" pants="#3d3357" mood="shock" pose={POSES.phone} holdR={<Phone s={0.6} rot={-20} />} />
      <Char x={180} y={1880} s={0.7} seed="c" hair="curly" skin={SKINS[2]} shirt="#E07A5F" mood="grin" pose={POSES.cheer} />
      <Char x={950} y={1880} s={0.7} seed="d" bot mood="happy" pose={POSES.wave} />
      <Char x={480} y={1900} s={0.6} seed="e" hair="bald" hairC="#aaa" glasses mustache skin={SKINS[1]} shirt="#fff" jacket="#5b4632" mood="think" pose={POSES.think} hat="fedora" holdL={<Magnifier s={0.7} />} />
      <Plant x={80} y={1290} s={0.8} />
    </Room>
  </AbsoluteFill>
);
