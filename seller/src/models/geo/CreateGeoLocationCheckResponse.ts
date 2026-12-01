import { exists, mapValues } from '../../runtime.ts';
import {
  CreateGeoLocationCheckResponseFacts,
  CreateGeoLocationCheckResponseFactsFromJSON,
  CreateGeoLocationCheckResponseFactsFromJSONTyped,
  CreateGeoLocationCheckResponseFactsToJSON,
} from './CreateGeoLocationCheckResponseFacts.ts';
import {
  CreateGeoLocationCheckResponseHubFacts,
  CreateGeoLocationCheckResponseHubFactsFromJSON,
  CreateGeoLocationCheckResponseHubFactsFromJSONTyped,
  CreateGeoLocationCheckResponseHubFactsToJSON,
} from './CreateGeoLocationCheckResponseHubFacts.ts';
import {
  CreateGeoLocationCheckResponseRule,
  CreateGeoLocationCheckResponseRuleFromJSON,
  CreateGeoLocationCheckResponseRuleFromJSONTyped,
  CreateGeoLocationCheckResponseRuleToJSON,
} from './CreateGeoLocationCheckResponseRule.ts';
import {
  CreateGeoLocationCheckResponseServices,
  CreateGeoLocationCheckResponseServicesFromJSON,
  CreateGeoLocationCheckResponseServicesFromJSONTyped,
  CreateGeoLocationCheckResponseServicesToJSON,
} from './CreateGeoLocationCheckResponseServices.ts';

export interface CreateGeoLocationCheckResponse {
  ships: boolean;
  reason?: CreateGeoLocationCheckResponseReasonEnum;
  /**
   * Which address decided a refusal: the buyer's, or the ship-together hub.
   */
  stage?: CreateGeoLocationCheckResponseStageEnum;
  message?: string | null;
  rule?: CreateGeoLocationCheckResponseRule | null;
  /**
   * The answer could change once a fuller address (state, ZIP) is known.
   */
  partial: boolean;
  /**
   * An include metro rule could not see this ZIP (it is not mapped to any metro).
   */
  metroUnmapped?: boolean | null;
  facts: CreateGeoLocationCheckResponseFacts;
  hubFacts?: CreateGeoLocationCheckResponseHubFacts | null;
  /**
   * What the buyer could pick; empty when the policy does not ship there.
   */
  services: Array<CreateGeoLocationCheckResponseServices>;
  /**
   * Where the policy came from: the draft, a preset, or the seller's default.
   */
  policySource: CreateGeoLocationCheckResponsePolicySourceEnum;
}

export enum CreateGeoLocationCheckResponseReasonEnum {
  Embargoed = 'embargoed',
  ListingRestricted = 'listing_restricted',
  NotOffered = 'not_offered',
  Excluded = 'excluded',
  NotInShipTo = 'not_in_ship_to',
  ExcludedLocation = 'excluded_location',
  OutsideShipArea = 'outside_ship_area',
  PostalRequired = 'postal_required'
}/**
*/
export enum CreateGeoLocationCheckResponseStageEnum {
  Buyer = 'buyer',
  Hub = 'hub'
}/**
*/
export enum CreateGeoLocationCheckResponsePolicySourceEnum {
  Default = 'default',
  Draft = 'draft',
  Preset = 'preset'
}

export function CreateGeoLocationCheckResponseFromJSON(json: any): CreateGeoLocationCheckResponse {
  return CreateGeoLocationCheckResponseFromJSONTyped(json, false);
}

export function CreateGeoLocationCheckResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateGeoLocationCheckResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ships': json['ships'],
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
    'stage': !exists(json, 'stage') ? undefined : json['stage'],
    'message': !exists(json, 'message') ? undefined : json['message'],
    'rule': !exists(json, 'rule') ? undefined : CreateGeoLocationCheckResponseRuleFromJSON(json['rule']),
    'partial': json['partial'],
    'metroUnmapped': !exists(json, 'metroUnmapped') ? undefined : json['metroUnmapped'],
    'facts': CreateGeoLocationCheckResponseFactsFromJSON(json['facts']),
    'hubFacts': !exists(json, 'hubFacts') ? undefined : CreateGeoLocationCheckResponseHubFactsFromJSON(json['hubFacts']),
    'services': ((json['services'] as Array<any>).map(CreateGeoLocationCheckResponseServicesFromJSON)),
    'policySource': json['policySource'],
  };
}

export function CreateGeoLocationCheckResponseToJSON(value?: CreateGeoLocationCheckResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ships': value.ships,
    'reason': value.reason,
    'stage': value.stage,
    'message': value.message,
    'rule': CreateGeoLocationCheckResponseRuleToJSON(value.rule),
    'partial': value.partial,
    'metroUnmapped': value.metroUnmapped,
    'facts': CreateGeoLocationCheckResponseFactsToJSON(value.facts),
    'hubFacts': CreateGeoLocationCheckResponseHubFactsToJSON(value.hubFacts),
    'services': ((value.services as Array<any>).map(CreateGeoLocationCheckResponseServicesToJSON)),
    'policySource': value.policySource,
  };
}

