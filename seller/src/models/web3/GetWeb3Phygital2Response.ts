import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWeb3PhygitalResponsePhygital,
  CreateWeb3PhygitalResponsePhygitalFromJSON,
  CreateWeb3PhygitalResponsePhygitalFromJSONTyped,
  CreateWeb3PhygitalResponsePhygitalToJSON,
} from './CreateWeb3PhygitalResponsePhygital.ts';
import {
  GetWeb3Phygital2ResponseLinked,
  GetWeb3Phygital2ResponseLinkedFromJSON,
  GetWeb3Phygital2ResponseLinkedFromJSONTyped,
  GetWeb3Phygital2ResponseLinkedToJSON,
} from './GetWeb3Phygital2ResponseLinked.ts';

export interface GetWeb3Phygital2Response {
  linked: Array<GetWeb3Phygital2ResponseLinked>;
  redeemed: Array<CreateWeb3PhygitalResponsePhygital>;
}

export function GetWeb3Phygital2ResponseFromJSON(json: any): GetWeb3Phygital2Response {
  return GetWeb3Phygital2ResponseFromJSONTyped(json, false);
}

export function GetWeb3Phygital2ResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3Phygital2Response {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'linked': ((json['linked'] as Array<any>).map(GetWeb3Phygital2ResponseLinkedFromJSON)),
    'redeemed': ((json['redeemed'] as Array<any>).map(CreateWeb3PhygitalResponsePhygitalFromJSON)),
  };
}

export function GetWeb3Phygital2ResponseToJSON(value?: GetWeb3Phygital2Response | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'linked': ((value.linked as Array<any>).map(GetWeb3Phygital2ResponseLinkedToJSON)),
    'redeemed': ((value.redeemed as Array<any>).map(CreateWeb3PhygitalResponsePhygitalToJSON)),
  };
}

