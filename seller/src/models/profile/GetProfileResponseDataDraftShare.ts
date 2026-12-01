import { exists, mapValues } from '../../runtime.ts';
export interface GetProfileResponseDataDraftShare {
  template: GetProfileResponseDataDraftShareTemplateEnum;
  /**
   * ≤ 4; empty = the hero's headline stats.
   */
  stats: Array<{ [key: string]: any; }>;
  /**
   * null = the theme's primary.
   */
  accent?: string | null;
  /**
   * Drawn only when every stat on the card is verified.
   */
  showVerified: boolean;
  showPlatforms: boolean;
  showTimeframe: boolean;
  /**
   * ≤ 60.
   */
  headline?: string | null;
}

export enum GetProfileResponseDataDraftShareTemplateEnum {
  Minimal = 'minimal',
  Spotlight = 'spotlight',
  Grid = 'grid',
  Leaderboard = 'leaderboard'
}

export function GetProfileResponseDataDraftShareFromJSON(json: any): GetProfileResponseDataDraftShare {
  return GetProfileResponseDataDraftShareFromJSONTyped(json, false);
}

export function GetProfileResponseDataDraftShareFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetProfileResponseDataDraftShare {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'template': json['template'],
    'stats': json['stats'],
    'accent': !exists(json, 'accent') ? undefined : json['accent'],
    'showVerified': json['showVerified'],
    'showPlatforms': json['showPlatforms'],
    'showTimeframe': json['showTimeframe'],
    'headline': !exists(json, 'headline') ? undefined : json['headline'],
  };
}

export function GetProfileResponseDataDraftShareToJSON(value?: GetProfileResponseDataDraftShare | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'template': value.template,
    'stats': value.stats,
    'accent': value.accent,
    'showVerified': value.showVerified,
    'showPlatforms': value.showPlatforms,
    'showTimeframe': value.showTimeframe,
    'headline': value.headline,
  };
}

