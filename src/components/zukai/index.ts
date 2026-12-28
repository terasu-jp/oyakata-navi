// 記事（.mdx）で使う図解パーツ。記事では import 不要（kiji/[slug].astro で components として渡す）。
import Ketsuron from './Ketsuron.astro';
import Steps from './Steps.astro';
import Flow from './Flow.astro';
import MaruBatsu from './MaruBatsu.astro';
import Check from './Check.astro';
import Point from './Point.astro';
import Cta from './Cta.astro';
import HiyouCalc from './HiyouCalc.astro';
import JikanBars from './JikanBars.astro';
export const zukai = { Ketsuron, Steps, Flow, MaruBatsu, Check, Point, Cta, HiyouCalc, JikanBars };
export const ZUKAI_NAMES = Object.keys(zukai);
