import { exists, mapValues } from '../../runtime.ts';
export interface GetStoryAnalyticResponseDataSlides {
  storyId: string;
  position: number;
  mediaUrl: string;
  mediaKind: string;
  /**
   * Distinct buyers who saw this slide.
   */
  viewers: number;
  /**
   * Share of the run's viewers who reached this slide, 0..100.
   */
  reachedPct: number;
  /**
   * Share of this slide's viewers who did not reach the next one, 0..100; null on the last slide.
   */
  dropOffPct?: number | null;
  exits: number;
  tapsForward: number;
  tapsBack: number;
  stickerClicks: number;
}

export function GetStoryAnalyticResponseDataSlidesFromJSON(json: any): GetStoryAnalyticResponseDataSlides {
  return GetStoryAnalyticResponseDataSlidesFromJSONTyped(json, false);
}

export function GetStoryAnalyticResponseDataSlidesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStoryAnalyticResponseDataSlides {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'storyId': json['storyId'],
    'position': json['position'],
    'mediaUrl': json['mediaUrl'],
    'mediaKind': json['mediaKind'],
    'viewers': json['viewers'],
    'reachedPct': json['reachedPct'],
    'dropOffPct': !exists(json, 'dropOffPct') ? undefined : json['dropOffPct'],
    'exits': json['exits'],
    'tapsForward': json['tapsForward'],
    'tapsBack': json['tapsBack'],
    'stickerClicks': json['stickerClicks'],
  };
}

export function GetStoryAnalyticResponseDataSlidesToJSON(value?: GetStoryAnalyticResponseDataSlides | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'storyId': value.storyId,
    'position': value.position,
    'mediaUrl': value.mediaUrl,
    'mediaKind': value.mediaKind,
    'viewers': value.viewers,
    'reachedPct': value.reachedPct,
    'dropOffPct': value.dropOffPct,
    'exits': value.exits,
    'tapsForward': value.tapsForward,
    'tapsBack': value.tapsBack,
    'stickerClicks': value.stickerClicks,
  };
}

