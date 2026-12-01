import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketLearnByConceptResponseQuiz {
  /**
   * Stable id: the server's answer key is keyed by it.
   */
  id: string;
  prompt: string;
  choices: Array<string>;
}

export function GetVaultMarketLearnByConceptResponseQuizFromJSON(json: any): GetVaultMarketLearnByConceptResponseQuiz {
  return GetVaultMarketLearnByConceptResponseQuizFromJSONTyped(json, false);
}

export function GetVaultMarketLearnByConceptResponseQuizFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketLearnByConceptResponseQuiz {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'prompt': json['prompt'],
    'choices': json['choices'],
  };
}

export function GetVaultMarketLearnByConceptResponseQuizToJSON(value?: GetVaultMarketLearnByConceptResponseQuiz | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'prompt': value.prompt,
    'choices': value.choices,
  };
}

