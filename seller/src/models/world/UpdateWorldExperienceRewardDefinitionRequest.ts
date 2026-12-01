import { exists, mapValues } from '../../runtime.ts';
export interface UpdateWorldExperienceRewardDefinitionRequest {
  key?: string;
  kind?: UpdateWorldExperienceRewardDefinitionRequestKindEnum;
  name?: string;
  description?: string;
  imageUrl?: string | null;
  cosmeticId?: string;
  amount?: number;
  perPlayerDaily?: number;
  active?: boolean;
}

export enum UpdateWorldExperienceRewardDefinitionRequestKindEnum {
  Item = 'item',
  Cosm = 'cosm',
  Decor = 'decor',
  Cbx = 'cbx',
  Pin = 'pin',
  Emote = 'emote'
}

export function UpdateWorldExperienceRewardDefinitionRequestFromJSON(json: any): UpdateWorldExperienceRewardDefinitionRequest {
  return UpdateWorldExperienceRewardDefinitionRequestFromJSONTyped(json, false);
}

export function UpdateWorldExperienceRewardDefinitionRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldExperienceRewardDefinitionRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'key': !exists(json, 'key') ? undefined : json['key'],
    'kind': !exists(json, 'kind') ? undefined : json['kind'],
    'name': !exists(json, 'name') ? undefined : json['name'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'cosmeticId': !exists(json, 'cosmeticId') ? undefined : json['cosmeticId'],
    'amount': !exists(json, 'amount') ? undefined : json['amount'],
    'perPlayerDaily': !exists(json, 'perPlayerDaily') ? undefined : json['perPlayerDaily'],
    'active': !exists(json, 'active') ? undefined : json['active'],
  };
}

export function UpdateWorldExperienceRewardDefinitionRequestToJSON(value?: UpdateWorldExperienceRewardDefinitionRequest | null): any {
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

