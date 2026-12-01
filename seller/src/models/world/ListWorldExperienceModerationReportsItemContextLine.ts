import { exists, mapValues } from '../../runtime.ts';
/**
 * The reported chat line itself (chat_line reports).
 */
export interface ListWorldExperienceModerationReportsItemContextLine {
  id: string;
  sub: string;
  /**
   * Written by the reporter / by the reported player.
   */
  mine: boolean;
  target: boolean;
  raw: string;
  shown: string;
  at: string;
}

export function ListWorldExperienceModerationReportsItemContextLineFromJSON(json: any): ListWorldExperienceModerationReportsItemContextLine {
  return ListWorldExperienceModerationReportsItemContextLineFromJSONTyped(json, false);
}

export function ListWorldExperienceModerationReportsItemContextLineFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldExperienceModerationReportsItemContextLine {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'sub': json['sub'],
    'mine': json['mine'],
    'target': json['target'],
    'raw': json['raw'],
    'shown': json['shown'],
    'at': json['at'],
  };
}

export function ListWorldExperienceModerationReportsItemContextLineToJSON(value?: ListWorldExperienceModerationReportsItemContextLine | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'sub': value.sub,
    'mine': value.mine,
    'target': value.target,
    'raw': value.raw,
    'shown': value.shown,
    'at': value.at,
  };
}

