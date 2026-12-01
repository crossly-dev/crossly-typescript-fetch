import { exists, mapValues } from '../../runtime.ts';
import {
  CreateLookbookCampaignRequestAudience,
  CreateLookbookCampaignRequestAudienceFromJSON,
  CreateLookbookCampaignRequestAudienceFromJSONTyped,
  CreateLookbookCampaignRequestAudienceToJSON,
} from './CreateLookbookCampaignRequestAudience.ts';

export interface CreateLookbookCampaignRequest {
  collectionId: string;
  subject: string;
  footerAddress: string;
  audience: CreateLookbookCampaignRequestAudience;
  credentialId?: string | null;
  preheader?: string | null;
  intro?: string | null;
  scheduledAt?: string | null;
  idempotencyKey?: string | null;
}

export function CreateLookbookCampaignRequestFromJSON(json: any): CreateLookbookCampaignRequest {
  return CreateLookbookCampaignRequestFromJSONTyped(json, false);
}

export function CreateLookbookCampaignRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateLookbookCampaignRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'collectionId': json['collectionId'],
    'subject': json['subject'],
    'footerAddress': json['footerAddress'],
    'audience': CreateLookbookCampaignRequestAudienceFromJSON(json['audience']),
    'credentialId': !exists(json, 'credentialId') ? undefined : json['credentialId'],
    'preheader': !exists(json, 'preheader') ? undefined : json['preheader'],
    'intro': !exists(json, 'intro') ? undefined : json['intro'],
    'scheduledAt': !exists(json, 'scheduledAt') ? undefined : json['scheduledAt'],
    'idempotencyKey': !exists(json, 'idempotencyKey') ? undefined : json['idempotencyKey'],
  };
}

export function CreateLookbookCampaignRequestToJSON(value?: CreateLookbookCampaignRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'collectionId': value.collectionId,
    'subject': value.subject,
    'footerAddress': value.footerAddress,
    'audience': CreateLookbookCampaignRequestAudienceToJSON(value.audience),
    'credentialId': value.credentialId,
    'preheader': value.preheader,
    'intro': value.intro,
    'scheduledAt': value.scheduledAt,
    'idempotencyKey': value.idempotencyKey,
  };
}

