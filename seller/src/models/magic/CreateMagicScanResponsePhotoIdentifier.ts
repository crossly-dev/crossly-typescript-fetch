import { exists, mapValues } from '../../runtime.ts';
import {
  CreateMagicScanResponsePhotoIdentifierIdentifier,
  CreateMagicScanResponsePhotoIdentifierIdentifierFromJSON,
  CreateMagicScanResponsePhotoIdentifierIdentifierFromJSONTyped,
  CreateMagicScanResponsePhotoIdentifierIdentifierToJSON,
} from './CreateMagicScanResponsePhotoIdentifierIdentifier.ts';

/**
 * A checksummed identifier established from the photo itself, or null.
 * 
 * ── WHY THIS OUTRANKS EVERYTHING ELSE IN THIS RESULT ─────────────
 * The rest of a scan is RESEMBLANCE: eBay image search and CLIP ranking
 * find listings that look like the seller's photo, which is the right tool
 * when nothing better exists and is strictly worse than knowing what the
 * thing IS. A GTIN read off a barcode, or matched against a retailer's own
 * product shot, resolves to catalogue data, real comps and a price history
 * for THAT product rather than for products that photograph like it.
 * 
 * Null far more often than not, and deliberately so — see
 * `identify-from-photo.ts` for why the floors are set where they are. A
 * wrong identifier silently attaches a seller's listing to another
 * product's identity, which is worse than no identifier at all.
 */
export interface CreateMagicScanResponsePhotoIdentifier {
  identifier: CreateMagicScanResponsePhotoIdentifierIdentifier;
  source: CreateMagicScanResponsePhotoIdentifierSourceEnum;
  /**
   * 0–1. What it is depends on `source`; see the rungs below.
   */
  confidence: number;
  /**
   * Human-readable, for a UI that has to explain why it prefilled a field.
   */
  reason: string;
}

export enum CreateMagicScanResponsePhotoIdentifierSourceEnum {
  Ocr = 'ocr',
  VisualOffsite = 'visual_offsite'
}

export function CreateMagicScanResponsePhotoIdentifierFromJSON(json: any): CreateMagicScanResponsePhotoIdentifier {
  return CreateMagicScanResponsePhotoIdentifierFromJSONTyped(json, false);
}

export function CreateMagicScanResponsePhotoIdentifierFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateMagicScanResponsePhotoIdentifier {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'identifier': CreateMagicScanResponsePhotoIdentifierIdentifierFromJSON(json['identifier']),
    'source': json['source'],
    'confidence': json['confidence'],
    'reason': json['reason'],
  };
}

export function CreateMagicScanResponsePhotoIdentifierToJSON(value?: CreateMagicScanResponsePhotoIdentifier | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'identifier': CreateMagicScanResponsePhotoIdentifierIdentifierToJSON(value.identifier),
    'source': value.source,
    'confidence': value.confidence,
    'reason': value.reason,
  };
}

