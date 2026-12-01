import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldGameMineResponseDataNextSteps {
  id: GetWorldGameMineResponseDataNextStepsIdEnum;
  label: string;
  tab: GetWorldGameMineResponseDataNextStepsTabEnum;
  done: boolean;
}

export enum GetWorldGameMineResponseDataNextStepsIdEnum {
  Thumbnail = 'thumbnail',
  Publish = 'publish',
  Access = 'access',
  Questionnaire = 'questionnaire',
  FixReview = 'fix_review'
}/**
*/
export enum GetWorldGameMineResponseDataNextStepsTabEnum {
  Settings = 'settings',
  Overview = 'overview',
  Details = 'details',
  Badges = 'badges',
  Rewards = 'rewards',
  Access = 'access',
  Places = 'places',
  Localization = 'localization',
  Versions = 'versions',
  Assets = 'assets',
  Safety = 'safety',
  Collaborators = 'collaborators',
  Monetize = 'monetize',
  LiveOps = 'live-ops',
  Servers = 'servers'
}

export function GetWorldGameMineResponseDataNextStepsFromJSON(json: any): GetWorldGameMineResponseDataNextSteps {
  return GetWorldGameMineResponseDataNextStepsFromJSONTyped(json, false);
}

export function GetWorldGameMineResponseDataNextStepsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldGameMineResponseDataNextSteps {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'label': json['label'],
    'tab': json['tab'],
    'done': json['done'],
  };
}

export function GetWorldGameMineResponseDataNextStepsToJSON(value?: GetWorldGameMineResponseDataNextSteps | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'label': value.label,
    'tab': value.tab,
    'done': value.done,
  };
}

