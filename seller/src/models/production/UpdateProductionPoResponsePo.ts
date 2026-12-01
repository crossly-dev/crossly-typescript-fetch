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
	if (json == null) return json;
	return {
		'id': json['id'],
		'createdAt': (new Date(json['createdAt'])),
		'updatedAt': (new Date(json['updatedAt'])),
		'status': json['status'],
		'notes': json['notes'] ?? undefined,
		'supplierName': json['supplierName'] ?? undefined,
		'merchantId': json['merchantId'],
		'trackingCode': json['trackingCode'] ?? undefined,
		'candidateId': json['candidateId'],
		'supplierContact': json['supplierContact'] ?? undefined,
		'freightMode': json['freightMode'] ?? undefined,
		'estimateLandedCents': json['estimateLandedCents'] ?? undefined,
		'actualUnitFobCents': json['actualUnitFobCents'] ?? undefined,
		'actualToolingCents': json['actualToolingCents'] ?? undefined,
		'actualSamplesCents': json['actualSamplesCents'] ?? undefined,
		'actualFreightCents': json['actualFreightCents'] ?? undefined,
		'actualDutyCents': json['actualDutyCents'] ?? undefined,
		'actualQcCents': json['actualQcCents'] ?? undefined,
		'actualThreeplCents': json['actualThreeplCents'] ?? undefined,
		'actualLandedCents': json['actualLandedCents'] ?? undefined,
		'sampleRounds': json['sampleRounds'],
		'qcStatus': json['qcStatus'] ?? undefined,
		'qcNotes': json['qcNotes'] ?? undefined,
	};
}
export function UpdateProductionPoResponsePoToJSON(value?: UpdateProductionPoResponsePo | null): any {
	if (value == null) return value;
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
