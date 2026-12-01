import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldExperienceRewardDefinitionRequest {
  key: string;
  kind: CreateWorldExperienceRewardDefinitionRequestKindEnum;
  name: string;
  description?: string;
  imageUrl?: string | null;
  cosmeticId?: string;
  amount?: number;
  perPlayerDaily?: number;
  active?: boolean;
}

export enum CreateWorldExperienceRewardDefinitionRequestKindEnum {
  Item = 'item',
  Cosm = 'cosm',
  Decor = 'decor',
  Cbx = 'cbx',
  Pin = 'pin',
  Emote = 'emote'
}

export function CreateWorldExperienceRewardDefinitionRequestFromJSON(json: any): CreateWorldExperienceRewardDefinitionRequest {
  return CreateWorldExperienceRewardDefinitionRequestFromJSONTyped(json, false);
}

export function CreateWorldExperienceRewardDefinitionRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceRewardDefinitionRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'key': json['key'],
    'kind': json['kind'],
    'name': json['name'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'cosmeticId': !exists(json, 'cosmeticId') ? undefined : json['cosmeticId'],
    'amount': !exists(json, 'amount') ? undefined : json['amount'],
    'perPlayerDaily': !exists(json, 'perPlayerDaily') ? undefined : json['perPlayerDaily'],
    'active': !exists(json, 'active') ? undefined : json['active'],
  };
}

export function CreateWorldExperienceRewardDefinitionRequestToJSON(value?: CreateWorldExperienceRewardDefinitionRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'key': value.key,
    'kind': value.kind,
    'name': value.name,
    'description': value.description,
    'imageUrl': value.imageUrl,
    'cosmeticId': value.cosmeticId,
    'amount': value.amount,
    'perPlayerDaily': value.perPlayerDaily,
    'active': value.active,
  };
}

