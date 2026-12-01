import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketLearnByConceptResponseQuiz,
  GetVaultMarketLearnByConceptResponseQuizFromJSON,
  GetVaultMarketLearnByConceptResponseQuizFromJSONTyped,
  GetVaultMarketLearnByConceptResponseQuizToJSON,
} from './GetVaultMarketLearnByConceptResponseQuiz.ts';
import {
  GetVaultMarketLearnByConceptResponseRelatedItem,
  GetVaultMarketLearnByConceptResponseRelatedItemFromJSON,
  GetVaultMarketLearnByConceptResponseRelatedItemFromJSONTyped,
  GetVaultMarketLearnByConceptResponseRelatedItemToJSON,
} from './GetVaultMarketLearnByConceptResponseRelatedItem.ts';
import {
  GetVaultMarketLearnByConceptResponseSections,
  GetVaultMarketLearnByConceptResponseSectionsFromJSON,
  GetVaultMarketLearnByConceptResponseSectionsFromJSONTyped,
  GetVaultMarketLearnByConceptResponseSectionsToJSON,
} from './GetVaultMarketLearnByConceptResponseSections.ts';

export interface GetVaultMarketLearnByConceptResponse {
  passedAt?: string | null;
  slug: GetVaultMarketLearnByConceptResponseSlugEnum;
  title: string;
  /**
   * One sentence: the meta description and the hub card.
   */
  summary: string;
  sections: Array<GetVaultMarketLearnByConceptResponseSections>;
  quiz: Array<GetVaultMarketLearnByConceptResponseQuiz>;
  related: Array<GetVaultMarketLearnByConceptResponseRelatedItem>;
}

export enum GetVaultMarketLearnByConceptResponseSlugEnum {
  Lending = 'lending',
  InstantExit = 'instant-exit',
  Shorts = 'shorts',
  Liens = 'liens',
  Auctions = 'auctions',
  Indexes = 'indexes',
  Marks = 'marks',
  VaultShares = 'vault-shares'
}

export function GetVaultMarketLearnByConceptResponseFromJSON(json: any): GetVaultMarketLearnByConceptResponse {
  return GetVaultMarketLearnByConceptResponseFromJSONTyped(json, false);
}

export function GetVaultMarketLearnByConceptResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketLearnByConceptResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'passedAt': !exists(json, 'passedAt') ? undefined : json['passedAt'],
    'slug': json['slug'],
    'title': json['title'],
    'summary': json['summary'],
    'sections': ((json['sections'] as Array<any>).map(GetVaultMarketLearnByConceptResponseSectionsFromJSON)),
    'quiz': ((json['quiz'] as Array<any>).map(GetVaultMarketLearnByConceptResponseQuizFromJSON)),
    'related': ((json['related'] as Array<any>).map(GetVaultMarketLearnByConceptResponseRelatedItemFromJSON)),
  };
}

export function GetVaultMarketLearnByConceptResponseToJSON(value?: GetVaultMarketLearnByConceptResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'passedAt': value.passedAt,
    'slug': value.slug,
    'title': value.title,
    'summary': value.summary,
    'sections': ((value.sections as Array<any>).map(GetVaultMarketLearnByConceptResponseSectionsToJSON)),
    'quiz': ((value.quiz as Array<any>).map(GetVaultMarketLearnByConceptResponseQuizToJSON)),
    'related': ((value.related as Array<any>).map(GetVaultMarketLearnByConceptResponseRelatedItemToJSON)),
  };
}

