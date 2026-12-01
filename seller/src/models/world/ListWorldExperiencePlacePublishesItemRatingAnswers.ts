import { exists, mapValues } from '../../runtime.ts';
export interface ListWorldExperiencePlacePublishesItemRatingAnswers {
  /**
   * Present (2) on every answer set written since Mature; absent = version 1.
   */
  version?: number | null;
  violence: ListWorldExperiencePlacePublishesItemRatingAnswersViolenceEnum;
  /**
   * Blood shown when characters are hurt.
   */
  blood: ListWorldExperiencePlacePublishesItemRatingAnswersBloodEnum;
  fear: ListWorldExperiencePlacePublishesItemRatingAnswersFearEnum;
  /**
   * Crude humour / innuendo (never sexual content).
   */
  crudeHumour: ListWorldExperiencePlacePublishesItemRatingAnswersCrudeHumourEnum;
  /**
   * Strong language written into the experience (player chat is filtered separately).
   */
  language: ListWorldExperiencePlacePublishesItemRatingAnswersLanguageEnum;
  /**
   * Romantic themes. Sexual content and nudity are never allowed on Crossly.
   */
  romance: ListWorldExperiencePlacePublishesItemRatingAnswersRomanceEnum;
  /**
   * Nudity of any kind (never allowed).
   */
  nudity: boolean;
  /**
   * References to alcohol, tobacco or drugs.
   */
  substances: ListWorldExperiencePlacePublishesItemRatingAnswersSubstancesEnum;
  /**
   * Simulated gambling with no real-money value.
   */
  simulatedGambling: boolean;
  /**
   * Wagering anything bought with money, or prizes redeemable for money or goods (never allowed).
   */
  realMoneyGambling: boolean;
  /**
   * Players can chat or share user-made text / creations.
   */
  userInteraction: boolean;
  /**
   * Real-world commerce happens (shop objects / purchases).
   */
  purchases: boolean;
  /**
   * Paid random items (loot boxes) are sold.
   */
  randomItems: boolean;
}

export enum ListWorldExperiencePlacePublishesItemRatingAnswersViolenceEnum {
  None = 'none',
  Cartoon = 'cartoon',
  Realistic = 'realistic',
  Intense = 'intense',
  Gore = 'gore'
}/**
*/
export enum ListWorldExperiencePlacePublishesItemRatingAnswersBloodEnum {
  None = 'none',
  Strong = 'strong',
  Mild = 'mild'
}/**
*/
export enum ListWorldExperiencePlacePublishesItemRatingAnswersFearEnum {
  None = 'none',
  Strong = 'strong',
  Moderate = 'moderate',
  Mild = 'mild'
}/**
*/
export enum ListWorldExperiencePlacePublishesItemRatingAnswersCrudeHumourEnum {
  None = 'none',
  Strong = 'strong',
  Moderate = 'moderate',
  Mild = 'mild'
}/**
*/
export enum ListWorldExperiencePlacePublishesItemRatingAnswersLanguageEnum {
  None = 'none',
  Strong = 'strong',
  Mild = 'mild'
}/**
*/
export enum ListWorldExperiencePlacePublishesItemRatingAnswersRomanceEnum {
  None = 'none',
  Strong = 'strong',
  Mild = 'mild',
  Sexual = 'sexual'
}/**
*/
export enum ListWorldExperiencePlacePublishesItemRatingAnswersSubstancesEnum {
  None = 'none',
  Use = 'use',
  References = 'references'
}

export function ListWorldExperiencePlacePublishesItemRatingAnswersFromJSON(json: any): ListWorldExperiencePlacePublishesItemRatingAnswers {
  return ListWorldExperiencePlacePublishesItemRatingAnswersFromJSONTyped(json, false);
}

export function ListWorldExperiencePlacePublishesItemRatingAnswersFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldExperiencePlacePublishesItemRatingAnswers {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'version': !exists(json, 'version') ? undefined : json['version'],
    'violence': json['violence'],
    'blood': json['blood'],
    'fear': json['fear'],
    'crudeHumour': json['crudeHumour'],
    'language': json['language'],
    'romance': json['romance'],
    'nudity': json['nudity'],
    'substances': json['substances'],
    'simulatedGambling': json['simulatedGambling'],
    'realMoneyGambling': json['realMoneyGambling'],
    'userInteraction': json['userInteraction'],
    'purchases': json['purchases'],
    'randomItems': json['randomItems'],
  };
}

export function ListWorldExperiencePlacePublishesItemRatingAnswersToJSON(value?: ListWorldExperiencePlacePublishesItemRatingAnswers | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'version': value.version,
    'violence': value.violence,
    'blood': value.blood,
    'fear': value.fear,
    'crudeHumour': value.crudeHumour,
    'language': value.language,
    'romance': value.romance,
    'nudity': value.nudity,
    'substances': value.substances,
    'simulatedGambling': value.simulatedGambling,
    'realMoneyGambling': value.realMoneyGambling,
    'userInteraction': value.userInteraction,
    'purchases': value.purchases,
    'randomItems': value.randomItems,
  };
}

