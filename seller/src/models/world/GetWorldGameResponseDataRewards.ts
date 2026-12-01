import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldGameResponseDataRewards {
  id: string;
  grant: GetWorldGameResponseDataRewardsGrantEnum;
  when: GetWorldGameResponseDataRewardsWhenEnum;
  perPlayerPerDay: number;
  amount?: number | null;
}

export enum GetWorldGameResponseDataRewardsGrantEnum {
  Item = 'item',
  Cosm = 'cosm',
  Decor = 'decor',
  Cbx = 'cbx',
  Pin = 'pin',
  Emote = 'emote'
}/**
*/
export enum GetWorldGameResponseDataRewardsWhenEnum {
  Score = 'score',
  Win = 'win',
  Play = 'play'
}

export function GetWorldGameResponseDataRewardsFromJSON(json: any): GetWorldGameResponseDataRewards {
  return GetWorldGameResponseDataRewardsFromJSONTyped(json, false);
}

export function GetWorldGameResponseDataRewardsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldGameResponseDataRewards {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'grant': json['grant'],
    'when': json['when'],
    'perPlayerPerDay': json['perPlayerPerDay'],
    'amount': !exists(json, 'amount') ? undefined : json['amount'],
  };
}

export function GetWorldGameResponseDataRewardsToJSON(value?: GetWorldGameResponseDataRewards | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'grant': value.grant,
    'when': value.when,
    'perPlayerPerDay': value.perPlayerPerDay,
    'amount': value.amount,
  };
}

