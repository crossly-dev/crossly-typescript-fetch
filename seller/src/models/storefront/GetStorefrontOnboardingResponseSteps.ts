import { exists, mapValues } from '../../runtime.ts';
export interface GetStorefrontOnboardingResponseSteps {
  key: GetStorefrontOnboardingResponseStepsKeyEnum;
  done: boolean;
  /**
   * Always true — no step is required (design decision).
   */
  skippable: boolean;
  /**
   * Where the hub fixes/does this step.
   */
  path: string;
}

export enum GetStorefrontOnboardingResponseStepsKeyEnum {
  nameOption = 'name',
  payouts = 'payouts',
  publish = 'publish',
  look = 'look',
  shipping_returns = 'shipping_returns',
  first_listing = 'first_listing'
}

export function GetStorefrontOnboardingResponseStepsFromJSON(json: any): GetStorefrontOnboardingResponseSteps {
  return GetStorefrontOnboardingResponseStepsFromJSONTyped(json, false);
}

export function GetStorefrontOnboardingResponseStepsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStorefrontOnboardingResponseSteps {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'key': json['key'],
    'done': json['done'],
    'skippable': json['skippable'],
    'path': json['path'],
  };
}

export function GetStorefrontOnboardingResponseStepsToJSON(value?: GetStorefrontOnboardingResponseSteps | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'key': value.key,
    'done': value.done,
    'skippable': value.skippable,
    'path': value.path,
  };
}

