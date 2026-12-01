import { exists, mapValues } from '../../runtime.ts';
export interface ListWorldExperiencePlacePublishesItemChecksScan {
  verdict: string;
  findings: number;
  flagged?: Array<{ [key: string]: any; }> | null;
}

export function ListWorldExperiencePlacePublishesItemChecksScanFromJSON(json: any): ListWorldExperiencePlacePublishesItemChecksScan {
  return ListWorldExperiencePlacePublishesItemChecksScanFromJSONTyped(json, false);
}

export function ListWorldExperiencePlacePublishesItemChecksScanFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldExperiencePlacePublishesItemChecksScan {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'verdict': json['verdict'],
    'findings': json['findings'],
    'flagged': !exists(json, 'flagged') ? undefined : json['flagged'],
  };
}

export function ListWorldExperiencePlacePublishesItemChecksScanToJSON(value?: ListWorldExperiencePlacePublishesItemChecksScan | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'verdict': value.verdict,
    'findings': value.findings,
    'flagged': value.flagged,
  };
}

