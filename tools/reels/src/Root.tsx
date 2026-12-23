import React from 'react';
import {Composition, Still} from 'remotion';
import {ReelCover} from './ReelCover';
import {FbCover, FB_W, FB_H} from './FbCover';
import {YtBanner, YT_W, YT_H} from './YtBanner';
import {FollowCardDemo} from './FollowCard';
import {Highlight, HIGHLIGHTS} from './Highlight';
import {HighlightCard} from './HighlightCard';
import {Reel0, REEL0_FRAMES} from './Reel0';
import {DayReel, dayFrames} from './DayReel';
import {EnergyReel, energyFrames} from './EnergyReel';
import {Reel0Energy, energy0Frames} from './Reel0Energy';
import {VoiceReel, voiceFrames} from './VoiceReel';
import {W, H} from './brand';
import {Carousel05, CW, CH, C5_SLIDES} from './Carousel05';
import {CarouselDay, CAR_DAYS, CAR_W, CAR_H, CAR_N} from './Carousels';
import {KitTest} from './KitTest';
import {Studio22, studio22Frames} from './Studio22';
import {Viral22, viral22Frames} from './Viral22';
import {Viral23, viral23Frames} from './Viral23';
import {Viral24, viral24Frames} from './Viral24';
import {Viral25, viral25Frames} from './Viral25';
import {MascotTest} from './brand/MascotTest';
import {Test3D} from './three/Test3D';
import {Viral26, viral26Frames} from './Viral26';
import {Viral27, viral27Frames} from './Viral27';
import {Doodle28, doodle28Frames} from './Doodle28';
import {Face1, face1Frames} from './Face1';
import {Carousel28, CAR28, Cover28} from './Carousel28';

export const Root: React.FC = () => (
  <>
    {HIGHLIGHTS.map((h) => <Still key={h.id} id={`HL-${h.id}`} component={Highlight} defaultProps={{id: h.id}} width={1080} height={1080} />)}
    {HIGHLIGHTS.map((h) => <Still key={'l' + h.id} id={`HL-${h.id}-light`} component={Highlight} defaultProps={{id: h.id, light: true}} width={1080} height={1080} />)}
    {HIGHLIGHTS.map((h) => <Still key={'c' + h.id} id={`HLCard-${h.id}`} component={HighlightCard} defaultProps={{id: h.id}} width={1080} height={1920} />)}
    <Composition id="FollowCardDemo" component={FollowCardDemo} durationInFrames={150} fps={30} width={W} height={H} />
    <Still id="YtBanner" component={YtBanner} width={YT_W} height={YT_H} />
    <Still id="YtBannerGuide" component={YtBanner} defaultProps={{guide: true}} width={YT_W} height={YT_H} />
    <Still id="FbCover" component={FbCover} width={FB_W} height={FB_H} />
    <Still id="Cover02" component={ReelCover} defaultProps={{day: 2}} width={W} height={H} />
    <Still id="Cover03" component={ReelCover} defaultProps={{day: 3}} width={W} height={H} />
    <Still id="Cover04" component={ReelCover} defaultProps={{day: 4}} width={W} height={H} />
    <Still id="Cover05" component={ReelCover} defaultProps={{day: 5}} width={W} height={H} />
    {Array.from({length: C5_SLIDES}).map((_, i) => <Still key={'c5' + i} id={`Car05-${i + 1}`} component={Carousel05} defaultProps={{n: i + 1}} width={CW} height={CH} />)}
    {CAR_DAYS.flatMap((d) => Array.from({length: CAR_N}).map((_, i) => <Still key={`car${d}-${i}`} id={`Car${String(d).padStart(2, '0')}-${i + 1}`} component={CarouselDay} defaultProps={{day: d, n: i + 1}} width={CAR_W} height={CAR_H} />))}
    <Still id="Cover06" component={ReelCover} defaultProps={{day: 6}} width={W} height={H} />
    <Still id="Cover07" component={ReelCover} defaultProps={{day: 7}} width={W} height={H} />
    <Composition id="KitTest" component={KitTest} durationInFrames={60} fps={30} width={W} height={H} />
    <Still id="Cover08" component={ReelCover} defaultProps={{day: 8}} width={W} height={H} />
    <Still id="Cover09" component={ReelCover} defaultProps={{day: 9}} width={W} height={H} />
    <Still id="Cover10" component={ReelCover} defaultProps={{day: 10}} width={W} height={H} />
    <Still id="Cover11" component={ReelCover} defaultProps={{day: 11}} width={W} height={H} />
    <Still id="Cover13" component={ReelCover} defaultProps={{day: 13}} width={W} height={H} />
    <Still id="Cover16" component={ReelCover} defaultProps={{day: 16}} width={W} height={H} />
    <Still id="Cover17" component={ReelCover} defaultProps={{day: 17}} width={W} height={H} />
    <Still id="Cover18" component={ReelCover} defaultProps={{day: 18}} width={W} height={H} />
    <Still id="Cover19" component={ReelCover} defaultProps={{day: 19}} width={W} height={H} />
    <Still id="Cover20" component={ReelCover} defaultProps={{day: 20}} width={W} height={H} />
    <Still id="Cover21" component={ReelCover} defaultProps={{day: 21}} width={W} height={H} />
    <Still id="Cover14" component={ReelCover} defaultProps={{day: 14}} width={W} height={H} />
    <Still id="Cover15" component={ReelCover} defaultProps={{day: 15}} width={W} height={H} />
    <Still id="Cover12" component={ReelCover} defaultProps={{day: 12}} width={W} height={H} />
    <Composition id="Voice01" component={VoiceReel} defaultProps={{day: 1}} durationInFrames={voiceFrames(1)} fps={30} width={W} height={H} />
    <Composition id="Voice02" component={VoiceReel} defaultProps={{day: 2}} durationInFrames={voiceFrames(2)} fps={30} width={W} height={H} />
    <Composition id="Voice02Short" component={VoiceReel} defaultProps={{day: 2, variant: 's'}} durationInFrames={voiceFrames(2, 's')} fps={30} width={W} height={H} />
    <Composition id="Voice03" component={VoiceReel} defaultProps={{day: 3}} durationInFrames={voiceFrames(3)} fps={30} width={W} height={H} />
    <Composition id="Voice03Short" component={VoiceReel} defaultProps={{day: 3, variant: 's'}} durationInFrames={voiceFrames(3, 's')} fps={30} width={W} height={H} />
    <Composition id="Voice04" component={VoiceReel} defaultProps={{day: 4}} durationInFrames={voiceFrames(4)} fps={30} width={W} height={H} />
    <Composition id="Voice04Short" component={VoiceReel} defaultProps={{day: 4, variant: 's'}} durationInFrames={voiceFrames(4, 's')} fps={30} width={W} height={H} />
    <Composition id="Voice05" component={VoiceReel} defaultProps={{day: 5}} durationInFrames={voiceFrames(5)} fps={30} width={W} height={H} />
    <Composition id="Voice05Short" component={VoiceReel} defaultProps={{day: 5, variant: 's'}} durationInFrames={voiceFrames(5, 's')} fps={30} width={W} height={H} />
    <Composition id="Voice06" component={VoiceReel} defaultProps={{day: 6}} durationInFrames={voiceFrames(6)} fps={30} width={W} height={H} />
    <Composition id="Voice06Short" component={VoiceReel} defaultProps={{day: 6, variant: 's'}} durationInFrames={voiceFrames(6, 's')} fps={30} width={W} height={H} />
    <Composition id="Voice07" component={VoiceReel} defaultProps={{day: 7}} durationInFrames={voiceFrames(7)} fps={30} width={W} height={H} />
    <Composition id="Voice07Short" component={VoiceReel} defaultProps={{day: 7, variant: 's'}} durationInFrames={voiceFrames(7, 's')} fps={30} width={W} height={H} />
    <Composition id="Voice08" component={VoiceReel} defaultProps={{day: 8}} durationInFrames={voiceFrames(8)} fps={30} width={W} height={H} />
    <Composition id="Voice09" component={VoiceReel} defaultProps={{day: 9}} durationInFrames={voiceFrames(9)} fps={30} width={W} height={H} />
    <Composition id="Voice10" component={VoiceReel} defaultProps={{day: 10}} durationInFrames={voiceFrames(10)} fps={30} width={W} height={H} />
    <Composition id="Voice11" component={VoiceReel} defaultProps={{day: 11}} durationInFrames={voiceFrames(11)} fps={30} width={W} height={H} />
    <Composition id="Voice12" component={VoiceReel} defaultProps={{day: 12}} durationInFrames={voiceFrames(12)} fps={30} width={W} height={H} />
    <Composition id="Voice13" component={VoiceReel} defaultProps={{day: 13}} durationInFrames={voiceFrames(13)} fps={30} width={W} height={H} />
    <Composition id="Voice13Short" component={VoiceReel} defaultProps={{day: 13, variant: 's'}} durationInFrames={voiceFrames(13, 's')} fps={30} width={W} height={H} />
    <Composition id="Voice16" component={VoiceReel} defaultProps={{day: 16}} durationInFrames={voiceFrames(16)} fps={30} width={W} height={H} />
    <Composition id="Voice17" component={VoiceReel} defaultProps={{day: 17}} durationInFrames={voiceFrames(17)} fps={30} width={W} height={H} />
    <Composition id="Voice18" component={VoiceReel} defaultProps={{day: 18}} durationInFrames={voiceFrames(18)} fps={30} width={W} height={H} />
    <Composition id="Voice19" component={VoiceReel} defaultProps={{day: 19}} durationInFrames={voiceFrames(19)} fps={30} width={W} height={H} />
    <Composition id="Voice20" component={VoiceReel} defaultProps={{day: 20}} durationInFrames={voiceFrames(20)} fps={30} width={W} height={H} />
    <Composition id="Voice21" component={VoiceReel} defaultProps={{day: 21}} durationInFrames={voiceFrames(21)} fps={30} width={W} height={H} />
    <Composition id="Viral22" component={Viral22} durationInFrames={viral22Frames} fps={30} width={W} height={H} />
      <Composition id="Viral23" component={Viral23} durationInFrames={viral23Frames} fps={30} width={W} height={H} />
      <Composition id="Viral24" component={Viral24} durationInFrames={viral24Frames} fps={30} width={W} height={H} />
      <Composition id="Viral25" component={Viral25} durationInFrames={viral25Frames} fps={30} width={W} height={H} />
      <Composition id="Viral26" component={Viral26} durationInFrames={viral26Frames} fps={30} width={W} height={H} />
      <Composition id="Cover28" component={Cover28} durationInFrames={30} fps={30} width={1080} height={1920} />
      <Composition id="Carousel28" component={Carousel28} durationInFrames={CAR28 * 30} fps={30} width={1080} height={1440} />
      <Composition id="Face1" component={Face1} durationInFrames={face1Frames} fps={30} width={W} height={H} />
      <Composition id="Doodle28" component={Doodle28} durationInFrames={doodle28Frames} fps={30} width={W} height={H} />
      <Composition id="Viral27" component={Viral27} durationInFrames={viral27Frames} fps={30} width={W} height={H} />
      <Composition id="MascotTest" component={MascotTest} durationInFrames={120} fps={30} width={1080} height={1920} />
      <Composition id="Test3D" component={Test3D} durationInFrames={180} fps={30} width={W} height={H} />
    <Composition id="Studio22" component={Studio22} durationInFrames={studio22Frames} fps={30} width={W} height={H} />
    <Composition id="Voice14" component={VoiceReel} defaultProps={{day: 14}} durationInFrames={voiceFrames(14)} fps={30} width={W} height={H} />
    <Composition id="Voice15" component={VoiceReel} defaultProps={{day: 15}} durationInFrames={voiceFrames(15)} fps={30} width={W} height={H} />
    <Composition id="Voice08Short" component={VoiceReel} defaultProps={{day: 8, variant: 's'}} durationInFrames={voiceFrames(8, 's')} fps={30} width={W} height={H} />
    <Composition id="Energy00" component={Reel0Energy} durationInFrames={energy0Frames()} fps={30} width={W} height={H} />
    <Composition id="Reel0" component={Reel0} durationInFrames={REEL0_FRAMES} fps={30} width={W} height={H} />
    {Array.from({length: 30}, (_, i) => i + 1).map((n) => (
      <Composition key={n} id={`Day${String(n).padStart(2, '0')}`} component={DayReel} defaultProps={{day: n}}
        durationInFrames={dayFrames(n)} fps={30} width={W} height={H} />
    ))}
    {Array.from({length: 30}, (_, i) => i + 1).map((n) => (
      <Composition key={'e' + n} id={`Energy${String(n).padStart(2, '0')}`} component={EnergyReel} defaultProps={{day: n}}
        durationInFrames={energyFrames(n)} fps={30} width={W} height={H} />
    ))}
  </>
);
