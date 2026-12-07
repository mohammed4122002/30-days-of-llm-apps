import sys, re
n = int(sys.argv[1]); p = 'src/VoiceReel.tsx'; s = open(p).read()
if f"VoiceDay{n}'" not in s:
    last = max(int(x) for x in re.findall(r"import V(\d+) from './voiceDay\d+\.json';", s))
    anchor = f"import V{last} from './voiceDay{last}.json';"
    s = s.replace(anchor, anchor + f"\nimport {{S{n}, KIND{n}}} from './VoiceDay{n}';\nimport V{n} from './voiceDay{n}.json';")
    s = re.sub(r"(const PLANS[^\n]*?)\};", lambda m: m.group(1) + f", '{n}': V{n} as any}};", s, count=1)
    s = re.sub(r"(const SCENES: Record<number, Record<string, SceneFC>> = \{[^\n]*?)\};", lambda m: m.group(1) + f", {n}: S{n}}};", s, count=1)
    s = re.sub(r"(const KINDS: Record<number, Record<string, Kind>> = \{[^\n]*?)\};", lambda m: m.group(1) + f", {n}: KIND{n}}};", s, count=1)
    open(p, 'w').write(s)
p = 'src/Root.tsx'; s = open(p).read()
if f'Voice{n}"' not in s:
    s = s.replace('    <Still id="Cover14"', f'    <Still id="Cover{n}" component={{ReelCover}} defaultProps={{{{day: {n}}}}} width={{W}} height={{H}} />\n    <Still id="Cover14"')
    s = s.replace('    <Composition id="Voice14"', f'    <Composition id="Voice{n}" component={{VoiceReel}} defaultProps={{{{day: {n}}}}} durationInFrames={{voiceFrames({n})}} fps={{30}} width={{W}} height={{H}} />\n    <Composition id="Voice14"')
    open(p, 'w').write(s)
print('registered', n)
