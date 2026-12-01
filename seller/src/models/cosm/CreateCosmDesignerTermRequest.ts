import { exists, mapValues } from '../../runtime.ts';
import {
  CreateCosmDesignerTermRequestSplits,
  CreateCosmDesignerTermRequestSplitsFromJSON,
  CreateCosmDesignerTermRequestSplitsFromJSONTyped,
  CreateCosmDesignerTermRequestSplitsToJSON,
} from './CreateCosmDesignerTermRequestSplits.ts';

export interface CreateCosmDesignerTermRequest {
  subjectId: string;
  cosmeticId: string;
  resaleAllowed?: boolean;
  maxResaleBaseUnits?: string | null;
  minResaleBaseUnits?: string | null;
  secondaryRoyaltyBps?: number;
  splits?: Array<CreateCosmDesignerTermRequestSplits>;
}

export function CreateCosmDesignerTermRequestFromJSON(json: any): CreateCosmDesignerTermRequest {
  return CreateCosmDesignerTermRequestFromJSONTyped(json, false);
}

export function CreateCosmDesignerTermRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCosmDesignerTermRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'subjectId': json['subjectId'],
    'cosmeticId': json['cosmeticId'],
    'resaleAllowed': !exists(json, 'resaleAllowed') ? undefined : json['resaleAllowed'],
    'maxResaleBaseUnits': !exists(json, 'maxResaleBaseUnits') ? undefined : json['maxResaleBaseUnits'],
    'minResaleBaseUnits': !exists(json, 'minResaleBaseUnits') ? undefined : json['minResaleBaseUnits'],
    'secondaryRoyaltyBps': !exists(json, 'secondaryRoyaltyBps') ? undefined : json['secondaryRoyaltyBps'],
    'splits': !exists(json, 'splits') ? undefined : ((json['splits'] as Array<any>).map(CreateCosmDesignerTermRequestSplitsFromJSON)),
  };
}

export function CreateCosmDesignerTermRequestToJSON(value?: CreateCosmDesignerTermRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'subjectId': value.subjectId,
    'cosmeticId': value.cosmeticId,
    'resaleAllowed': value.resaleAllowed,
    'maxResaleBaseUnits': value.maxResaleBaseUnits,
    'minResaleBaseUnits': value.minResaleBaseUnits,
    'secondaryRoyaltyBps': value.secondaryRoyaltyBps,
    'splits': value.splits === undefined ? undefined : ((value.splits as Array<any>).map(CreateCosmDesignerTermRequestSplitsToJSON)),
  };
}

