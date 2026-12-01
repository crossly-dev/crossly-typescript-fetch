import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWeb3OrderFulfillmentBatchResponseFulfillmentsComponents,
  CreateWeb3OrderFulfillmentBatchResponseFulfillmentsComponentsFromJSON,
  CreateWeb3OrderFulfillmentBatchResponseFulfillmentsComponentsFromJSONTyped,
  CreateWeb3OrderFulfillmentBatchResponseFulfillmentsComponentsToJSON,
} from './CreateWeb3OrderFulfillmentBatchResponseFulfillmentsComponents.ts';

export interface CreateWeb3OrderFulfillmentBatchResponseFulfillments {
  chain: string;
  orderHash: string;
  kind: CreateWeb3OrderFulfillmentBatchResponseFulfillmentsKindEnum;
  components: CreateWeb3OrderFulfillmentBatchResponseFulfillmentsComponents;
  signature: string;
  /**
   * Criteria offers: the token being sold into the offer, and its proof.
   */
  considerationCriteria?: Array<{ [key: string]: any; }> | null;
}

export enum CreateWeb3OrderFulfillmentBatchResponseFulfillmentsKindEnum {
  Listing = 'listing',
  Bundle = 'bundle',
  Offer = 'offer',
  PrivateListing = 'private_listing',
  CollectionOffer = 'collection_offer',
  TraitOffer = 'trait_offer'
}

export function CreateWeb3OrderFulfillmentBatchResponseFulfillmentsFromJSON(json: any): CreateWeb3OrderFulfillmentBatchResponseFulfillments {
  return CreateWeb3OrderFulfillmentBatchResponseFulfillmentsFromJSONTyped(json, false);
}

export function CreateWeb3OrderFulfillmentBatchResponseFulfillmentsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3OrderFulfillmentBatchResponseFulfillments {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'chain': json['chain'],
    'orderHash': json['orderHash'],
    'kind': json['kind'],
    'components': CreateWeb3OrderFulfillmentBatchResponseFulfillmentsComponentsFromJSON(json['components']),
    'signature': json['signature'],
    'considerationCriteria': !exists(json, 'considerationCriteria') ? undefined : json['considerationCriteria'],
  };
}

export function CreateWeb3OrderFulfillmentBatchResponseFulfillmentsToJSON(value?: CreateWeb3OrderFulfillmentBatchResponseFulfillments | null): any {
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
    'components': CreateWeb3OrderFulfillmentBatchResponseFulfillmentsComponentsToJSON(value.components),
    'signature': value.signature,
    'considerationCriteria': value.considerationCriteria,
  };
}

