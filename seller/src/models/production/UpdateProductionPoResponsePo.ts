import { exists, mapValues } from '../../runtime.ts';
export interface UpdateProductionPoResponsePo {
  id: string;
  createdAt: Date;
  updatedAt: Date;
  status: string;
  notes?: string | null;
  supplierName?: string | null;
  merchantId: string;
  trackingCode?: string | null;
  candidateId: string;
  supplierContact?: string | null;
  freightMode?: string | null;
  estimateLandedCents?: number | null;
  actualUnitFobCents?: number | null;
  actualToolingCents?: number | null;
  actualSamplesCents?: number | null;
  actualFreightCents?: number | null;
  actualDutyCents?: number | null;
  actualQcCents?: number | null;
  actualThreeplCents?: number | null;
  actualLandedCents?: number | null;
  sampleRounds: number;
  qcStatus?: string | null;
  qcNotes?: string | null;
}

export function UpdateProductionPoResponsePoFromJSON(json: any): UpdateProductionPoResponsePo {
  return UpdateProductionPoResponsePoFromJSONTyped(json, false);
}

export function UpdateProductionPoResponsePoFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateProductionPoResponsePo {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'createdAt': (new Date(json['createdAt'])),
    'updatedAt': (new Date(json['updatedAt'])),
    'status': json['status'],
    'notes': !exists(json, 'notes') ? undefined : json['notes'],
    'supplierName': !exists(json, 'supplierName') ? undefined : json['supplierName'],
    'merchantId': json['merchantId'],
    'trackingCode': !exists(json, 'trackingCode') ? undefined : json['trackingCode'],
    'candidateId': json['candidateId'],
    'supplierContact': !exists(json, 'supplierContact') ? undefined : json['supplierContact'],
    'freightMode': !exists(json, 'freightMode') ? undefined : json['freightMode'],
    'estimateLandedCents': !exists(json, 'estimateLandedCents') ? undefined : json['estimateLandedCents'],
    'actualUnitFobCents': !exists(json, 'actualUnitFobCents') ? undefined : json['actualUnitFobCents'],
    'actualToolingCents': !exists(json, 'actualToolingCents') ? undefined : json['actualToolingCents'],
    'actualSamplesCents': !exists(json, 'actualSamplesCents') ? undefined : json['actualSamplesCents'],
    'actualFreightCents': !exists(json, 'actualFreightCents') ? undefined : json['actualFreightCents'],
    'actualDutyCents': !exists(json, 'actualDutyCents') ? undefined : json['actualDutyCents'],
    'actualQcCents': !exists(json, 'actualQcCents') ? undefined : json['actualQcCents'],
    'actualThreeplCents': !exists(json, 'actualThreeplCents') ? undefined : json['actualThreeplCents'],
    'actualLandedCents': !exists(json, 'actualLandedCents') ? undefined : json['actualLandedCents'],
    'sampleRounds': json['sampleRounds'],
    'qcStatus': !exists(json, 'qcStatus') ? undefined : json['qcStatus'],
    'qcNotes': !exists(json, 'qcNotes') ? undefined : json['qcNotes'],
  };
}

export function UpdateProductionPoResponsePoToJSON(value?: UpdateProductionPoResponsePo | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'createdAt': (value.createdAt.toISOString()),
    'updatedAt': (value.updatedAt.toISOString()),
    'status': value.status,
    'notes': value.notes,
    'supplierName': value.supplierName,
    'merchantId': value.merchantId,
    'trackingCode': value.trackingCode,
    'candidateId': value.candidateId,
    'supplierContact': value.supplierContact,
    'freightMode': value.freightMode,
    'estimateLandedCents': value.estimateLandedCents,
    'actualUnitFobCents': value.actualUnitFobCents,
    'actualToolingCents': value.actualToolingCents,
    'actualSamplesCents': value.actualSamplesCents,
    'actualFreightCents': value.actualFreightCents,
    'actualDutyCents': value.actualDutyCents,
    'actualQcCents': value.actualQcCents,
    'actualThreeplCents': value.actualThreeplCents,
    'actualLandedCents': value.actualLandedCents,
    'sampleRounds': value.sampleRounds,
    'qcStatus': value.qcStatus,
    'qcNotes': value.qcNotes,
  };
}

