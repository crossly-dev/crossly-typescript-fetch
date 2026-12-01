import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketLearnQuizResponse {
  concept: CreateVaultMarketLearnQuizResponseConceptEnum;
  correct: Array<boolean>;
  score: number;
  of: number;
  passed: boolean;
  passedAt?: string | null;
  triesLeft?: number | null;
}

export enum CreateVaultMarketLearnQuizResponseConceptEnum {
  Lending = 'lending',
  InstantExit = 'instant-exit',
  Shorts = 'shorts',
  Liens = 'liens',
  Auctions = 'auctions',
  Indexes = 'indexes',
  Marks = 'marks',
  VaultShares = 'vault-shares'
}

export function CreateVaultMarketLearnQuizResponseFromJSON(json: any): CreateVaultMarketLearnQuizResponse {
  return CreateVaultMarketLearnQuizResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketLearnQuizResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketLearnQuizResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'concept': json['concept'],
    'correct': json['correct'],
    'score': json['score'],
    'of': json['of'],
    'passed': json['passed'],
    'passedAt': !exists(json, 'passedAt') ? undefined : json['passedAt'],
    'triesLeft': !exists(json, 'triesLeft') ? undefined : json['triesLeft'],
  };
}

export function CreateVaultMarketLearnQuizResponseToJSON(value?: CreateVaultMarketLearnQuizResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'concept': value.concept,
    'correct': value.correct,
    'score': value.score,
    'of': value.of,
    'passed': value.passed,
    'passedAt': value.passedAt,
    'triesLeft': value.triesLeft,
  };
}

