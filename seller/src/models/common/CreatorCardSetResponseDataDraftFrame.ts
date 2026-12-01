import { exists, mapValues } from '../../runtime.ts';
export interface CreatorCardSetResponseDataDraftFrame {
  accent: string;
  ink: string;
}

export function CreatorCardSetResponseDataDraftFrameFromJSON(json: any): CreatorCardSetResponseDataDraftFrame {
  return CreatorCardSetResponseDataDraftFrameFromJSONTyped(json, false);
}

export function CreatorCardSetResponseDataDraftFrameFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatorCardSetResponseDataDraftFrame {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'accent': json['accent'],
    'ink': json['ink'],
  };
}

export function CreatorCardSetResponseDataDraftFrameToJSON(value?: CreatorCardSetResponseDataDraftFrame | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'accent': value.accent,
    'ink': value.ink,
  };
}

