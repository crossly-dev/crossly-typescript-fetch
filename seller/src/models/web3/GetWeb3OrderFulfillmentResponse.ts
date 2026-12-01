import { exists, mapValues } from '../../runtime.ts';
import {
  GetWeb3OrderFulfillmentResponseComponents,
  GetWeb3OrderFulfillmentResponseComponentsFromJSON,
  GetWeb3OrderFulfillmentResponseComponentsFromJSONTyped,
  GetWeb3OrderFulfillmentResponseComponentsToJSON,
} from './GetWeb3OrderFulfillmentResponseComponents.ts';
import {
  GetWeb3OrderFulfillmentResponseConsiderationCriteria,
  GetWeb3OrderFulfillmentResponseConsiderationCriteriaFromJSON,
  GetWeb3OrderFulfillmentResponseConsiderationCriteriaFromJSONTyped,
  GetWeb3OrderFulfillmentResponseConsiderationCriteriaToJSON,
} from './GetWeb3OrderFulfillmentResponseConsiderationCriteria.ts';

export interface GetWeb3OrderFulfillmentResponse {
  chain: string;
  orderHash: string;
  kind: GetWeb3OrderFulfillmentResponseKindEnum;
  components: GetWeb3OrderFulfillmentResponseComponents;
  signature: string;
  /**
   * Criteria offers: the token being sold into the offer, and its proof.
   */
  considerationCriteria?: Array<GetWeb3OrderFulfillmentResponseConsiderationCriteria> | null;
}

export enum GetWeb3OrderFulfillmentResponseKindEnum {
  Listing = 'listing',
  Bundle = 'bundle',
  Offer = 'offer',
  PrivateListing = 'private_listing',
  CollectionOffer = 'collection_offer',
  TraitOffer = 'trait_offer'
}

export function GetWeb3OrderFulfillmentResponseFromJSON(json: any): GetWeb3OrderFulfillmentResponse {
  return GetWeb3OrderFulfillmentResponseFromJSONTyped(json, false);
}

export function GetWeb3OrderFulfillmentResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3OrderFulfillmentResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'chain': json['chain'],
    'orderHash': json['orderHash'],
    'kind': json['kind'],
    'components': GetWeb3OrderFulfillmentResponseComponentsFromJSON(json['components']),
    'signature': json['signature'],
    'considerationCriteria': !exists(json, 'considerationCriteria') ? undefined : (json['considerationCriteria'] === null ? null : (json['considerationCriteria'] as Array<any>).map(GetWeb3OrderFulfillmentResponseConsiderationCriteriaFromJSON)),
  };
}

export function GetWeb3OrderFulfillmentResponseToJSON(value?: GetWeb3OrderFulfillmentResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'chain': value.chain,
    'orderHash': value.orderHash,
    'kind': value.kind,
    'components': GetWeb3OrderFulfillmentResponseComponentsToJSON(value.components),
    'signature': value.signature,
    'considerationCriteria': value.considerationCriteria === undefined ? undefined : (value.considerationCriteria === null ? null : (value.considerationCriteria as Array<any>).map(GetWeb3OrderFulfillmentResponseConsiderationCriteriaToJSON)),
  };
}

