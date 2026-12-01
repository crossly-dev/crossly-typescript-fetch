import { exists, mapValues } from '../../runtime.ts';
export interface ListWorldGameRewardsItem {
  id: string;
  packageId: string;
  game: string;
  rewardId: string;
  grant: string;
  amount?: number | null;
  status: ListWorldGameRewardsItemStatusEnum;
  at: Date;
}

export enum ListWorldGameRewardsItemStatusEnum {
  Granted = 'granted',
  Unfunded = 'unfunded'
}

export function ListWorldGameRewardsItemFromJSON(json: any): ListWorldGameRewardsItem {
  return ListWorldGameRewardsItemFromJSONTyped(json, false);
}

export function ListWorldGameRewardsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldGameRewardsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'packageId': json['packageId'],
    'game': json['game'],
    'rewardId': json['rewardId'],
    'grant': json['grant'],
    'amount': !exists(json, 'amount') ? undefined : json['amount'],
    'status': json['status'],
    'at': (new Date(json['at'])),
  };
}

export function ListWorldGameRewardsItemToJSON(value?: ListWorldGameRewardsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'packageId': value.packageId,
    'game': value.game,
    'rewardId': value.rewardId,
    'grant': value.grant,
    'amount': value.amount,
    'status': value.status,
    'at': (value.at.toISOString()),
  };
}

