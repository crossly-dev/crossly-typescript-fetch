import { exists, mapValues } from '../../runtime.ts';
export interface CreateCosmDesignerTermRequestSplits {
  recipientSubjectId: string;
  shareBps: number;
  memo?: string | null;
}

export function CreateCosmDesignerTermRequestSplitsFromJSON(json: any): CreateCosmDesignerTermRequestSplits {
  return CreateCosmDesignerTermRequestSplitsFromJSONTyped(json, false);
}

export function CreateCosmDesignerTermRequestSplitsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCosmDesignerTermRequestSplits {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'recipientSubjectId': json['recipientSubjectId'],
    'shareBps': json['shareBps'],
    'memo': !exists(json, 'memo') ? undefined : json['memo'],
  };
}

export function CreateCosmDesignerTermRequestSplitsToJSON(value?: CreateCosmDesignerTermRequestSplits | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'recipientSubjectId': value.recipientSubjectId,
    'shareBps': value.shareBps,
    'memo': value.memo,
  };
}

