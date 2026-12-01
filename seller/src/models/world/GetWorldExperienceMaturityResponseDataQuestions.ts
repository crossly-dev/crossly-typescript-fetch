import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldExperienceMaturityResponseDataQuestions {
  key: GetWorldExperienceMaturityResponseDataQuestionsKeyEnum;
  label: string;
  /**
   * IARC descriptor group the question belongs to.
   */
  group: GetWorldExperienceMaturityResponseDataQuestionsGroupEnum;
  choices?: Array<{ [key: string]: any; }> | null;
}

export enum GetWorldExperienceMaturityResponseDataQuestionsKeyEnum {
  Language = 'language',
  Purchases = 'purchases',
  Violence = 'violence',
  Blood = 'blood',
  Fear = 'fear',
  CrudeHumour = 'crudeHumour',
  Romance = 'romance',
  Nudity = 'nudity',
  Substances = 'substances',
  SimulatedGambling = 'simulatedGambling',
  RealMoneyGambling = 'realMoneyGambling',
  UserInteraction = 'userInteraction',
  RandomItems = 'randomItems'
}/**
*/
export enum GetWorldExperienceMaturityResponseDataQuestionsGroupEnum {
  Never = 'never',
  Content = 'content',
  Interactive = 'interactive'
}

export function GetWorldExperienceMaturityResponseDataQuestionsFromJSON(json: any): GetWorldExperienceMaturityResponseDataQuestions {
  return GetWorldExperienceMaturityResponseDataQuestionsFromJSONTyped(json, false);
}

export function GetWorldExperienceMaturityResponseDataQuestionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceMaturityResponseDataQuestions {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'key': json['key'],
    'label': json['label'],
    'group': json['group'],
    'choices': !exists(json, 'choices') ? undefined : json['choices'],
  };
}

export function GetWorldExperienceMaturityResponseDataQuestionsToJSON(value?: GetWorldExperienceMaturityResponseDataQuestions | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'key': value.key,
    'label': value.label,
    'group': value.group,
    'choices': value.choices,
  };
}

