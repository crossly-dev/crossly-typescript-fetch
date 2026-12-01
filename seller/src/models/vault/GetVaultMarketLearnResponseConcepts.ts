import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketLearnResponseConcepts {
  slug: GetVaultMarketLearnResponseConceptsSlugEnum;
  title: string;
  summary: string;
  questions: number;
  passedAt?: string | null;
}

export enum GetVaultMarketLearnResponseConceptsSlugEnum {
  Lending = 'lending',
  InstantExit = 'instant-exit',
  Shorts = 'shorts',
  Liens = 'liens',
  Auctions = 'auctions',
  Indexes = 'indexes',
  Marks = 'marks',
  VaultShares = 'vault-shares'
}

export function GetVaultMarketLearnResponseConceptsFromJSON(json: any): GetVaultMarketLearnResponseConcepts {
  return GetVaultMarketLearnResponseConceptsFromJSONTyped(json, false);
}

export function GetVaultMarketLearnResponseConceptsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketLearnResponseConcepts {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'slug': json['slug'],
    'title': json['title'],
    'summary': json['summary'],
    'questions': json['questions'],
    'passedAt': !exists(json, 'passedAt') ? undefined : json['passedAt'],
  };
}

export function GetVaultMarketLearnResponseConceptsToJSON(value?: GetVaultMarketLearnResponseConcepts | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'slug': value.slug,
    'title': value.title,
    'summary': value.summary,
    'questions': value.questions,
    'passedAt': value.passedAt,
  };
}

