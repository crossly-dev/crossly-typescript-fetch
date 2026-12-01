import { exists, mapValues } from '../../runtime.ts';
import {
  CreateMagicScanResponseEbayHits,
  CreateMagicScanResponseEbayHitsFromJSON,
  CreateMagicScanResponseEbayHitsFromJSONTyped,
  CreateMagicScanResponseEbayHitsToJSON,
} from './CreateMagicScanResponseEbayHits.ts';
import {
  CreateMagicScanResponseEbayMatch,
  CreateMagicScanResponseEbayMatchFromJSON,
  CreateMagicScanResponseEbayMatchFromJSONTyped,
  CreateMagicScanResponseEbayMatchToJSON,
} from './CreateMagicScanResponseEbayMatch.ts';
import {
  CreateMagicScanResponseMatchReference,
  CreateMagicScanResponseMatchReferenceFromJSON,
  CreateMagicScanResponseMatchReferenceFromJSONTyped,
  CreateMagicScanResponseMatchReferenceToJSON,
} from './CreateMagicScanResponseMatchReference.ts';
import {
  CreateMagicScanResponsePhotoIdentifier,
  CreateMagicScanResponsePhotoIdentifierFromJSON,
  CreateMagicScanResponsePhotoIdentifierFromJSONTyped,
  CreateMagicScanResponsePhotoIdentifierToJSON,
} from './CreateMagicScanResponsePhotoIdentifier.ts';
import {
  CreateMagicScanResponsePossibleDuplicates,
  CreateMagicScanResponsePossibleDuplicatesFromJSON,
  CreateMagicScanResponsePossibleDuplicatesFromJSONTyped,
  CreateMagicScanResponsePossibleDuplicatesToJSON,
} from './CreateMagicScanResponsePossibleDuplicates.ts';
import {
  CreateMagicScanResponseTopHits,
  CreateMagicScanResponseTopHitsFromJSON,
  CreateMagicScanResponseTopHitsFromJSONTyped,
  CreateMagicScanResponseTopHitsToJSON,
} from './CreateMagicScanResponseTopHits.ts';

export interface CreateMagicScanResponse {
  runId: string;
  photoIdentifier?: CreateMagicScanResponsePhotoIdentifier | null;
  matchReference?: CreateMagicScanResponseMatchReference | null;
  ebayMatch?: CreateMagicScanResponseEbayMatch | null;
  /**
   * Unified top-10-globally list, ranked by CLIP visual similarity to
   * the seller's source photo. Each hit carries its origin platform.
   */
  topHits: Array<CreateMagicScanResponseTopHits>;
  /**
   * Legacy compat — UI's existing render. ebayHits now == visually-
   * validated eBay subset; otherMatches is re-grouped from topHits.
   */
  ebayHits: Array<CreateMagicScanResponseEbayHits>;
  otherMatches: { [key: string]: any; };
  /**
   * Every photo the seller uploaded for this scan, primary first.
   */
  imageUrls: Array<string>;
  /**
   * Vision-LLM aspects extracted across all photos. Populated only
   * when the seller has magic-list-vision-aspects enabled + a vision
   * provider configured. Empty otherwise.
   */
  visionAspects: { [key: string]: any; };
  /**
   * The seller's OWN listings/inventory that this scan probably duplicates
   * (image + fuzzy-title self-dedup). Empty when nothing matched. Drives the
   * "you may already have this" prompt.
   */
  possibleDuplicates: Array<CreateMagicScanResponsePossibleDuplicates>;
  cached: boolean;
  /**
   * Monthly vision calls (vision-quota.ts) this scan spent: the seller's Activity Log shows them as credits used.
   * 0 for a single-photo scan and for a re-scan of the same photos.
   */
  visionCallsUsed?: number | null;
}

export function CreateMagicScanResponseFromJSON(json: any): CreateMagicScanResponse {
  return CreateMagicScanResponseFromJSONTyped(json, false);
}

export function CreateMagicScanResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateMagicScanResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'runId': json['runId'],
    'photoIdentifier': !exists(json, 'photoIdentifier') ? undefined : CreateMagicScanResponsePhotoIdentifierFromJSON(json['photoIdentifier']),
    'matchReference': !exists(json, 'matchReference') ? undefined : CreateMagicScanResponseMatchReferenceFromJSON(json['matchReference']),
    'ebayMatch': !exists(json, 'ebayMatch') ? undefined : CreateMagicScanResponseEbayMatchFromJSON(json['ebayMatch']),
    'topHits': ((json['topHits'] as Array<any>).map(CreateMagicScanResponseTopHitsFromJSON)),
    'ebayHits': ((json['ebayHits'] as Array<any>).map(CreateMagicScanResponseEbayHitsFromJSON)),
    'otherMatches': json['otherMatches'],
    'imageUrls': json['imageUrls'],
    'visionAspects': json['visionAspects'],
    'possibleDuplicates': ((json['possibleDuplicates'] as Array<any>).map(CreateMagicScanResponsePossibleDuplicatesFromJSON)),
    'cached': json['cached'],
    'visionCallsUsed': !exists(json, 'visionCallsUsed') ? undefined : json['visionCallsUsed'],
  };
}

export function CreateMagicScanResponseToJSON(value?: CreateMagicScanResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'runId': value.runId,
    'photoIdentifier': CreateMagicScanResponsePhotoIdentifierToJSON(value.photoIdentifier),
    'matchReference': CreateMagicScanResponseMatchReferenceToJSON(value.matchReference),
    'ebayMatch': CreateMagicScanResponseEbayMatchToJSON(value.ebayMatch),
    'topHits': ((value.topHits as Array<any>).map(CreateMagicScanResponseTopHitsToJSON)),
    'ebayHits': ((value.ebayHits as Array<any>).map(CreateMagicScanResponseEbayHitsToJSON)),
    'otherMatches': value.otherMatches,
    'imageUrls': value.imageUrls,
    'visionAspects': value.visionAspects,
    'possibleDuplicates': ((value.possibleDuplicates as Array<any>).map(CreateMagicScanResponsePossibleDuplicatesToJSON)),
    'cached': value.cached,
    'visionCallsUsed': value.visionCallsUsed,
  };
}

