export interface UpdateProductionPoRequest {
	supplierName?: string | null;
	supplierContact?: string | null;
	freightMode?: UpdateProductionPoRequestFreightModeEnum;
	status?: UpdateProductionPoRequestStatusEnum;
	actualUnitFobCents?: any | null;
	actualToolingCents?: any | null;
	actualSamplesCents?: any | null;
	actualFreightCents?: any | null;
	actualDutyCents?: any | null;
	actualQcCents?: any | null;
	actualThreeplCents?: any | null;
	sampleRounds?: any | null;
	qcStatus?: UpdateProductionPoRequestQcStatusEnum;
	qcNotes?: string | null;
	trackingCode?: string | null;
	notes?: string | null;
}
export enum UpdateProductionPoRequestFreightModeEnum {
	Sea = 'sea',
	Air = 'air',
	Express = 'express'
}/**
*/
export enum UpdateProductionPoRequestStatusEnum {
	Cancelled = 'cancelled',
	Shipped = 'shipped',
	Received = 'received',
	Quoted = 'quoted',
	Sourcing = 'sourcing',
	Sampling = 'sampling',
	SampleApproved = 'sample_approved',
	InProduction = 'in_production'
}/**
*/
export enum UpdateProductionPoRequestQcStatusEnum {
	Pending = 'pending',
	Failed = 'failed',
	Passed = 'passed'
}
export function UpdateProductionPoRequestFromJSON(json: any): UpdateProductionPoRequest {
	return UpdateProductionPoRequestFromJSONTyped(json, false);
}
export function UpdateProductionPoRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateProductionPoRequest {
	if (json == null) return json;
	return {
		'supplierName': json['supplierName'] ?? undefined,
		'supplierContact': json['supplierContact'] ?? undefined,
		'freightMode': json['freightMode'] ?? undefined,
		'status': json['status'] ?? undefined,
		'actualUnitFobCents': json['actualUnitFobCents'] ?? undefined,
		'actualToolingCents': json['actualToolingCents'] ?? undefined,
		'actualSamplesCents': json['actualSamplesCents'] ?? undefined,
		'actualFreightCents': json['actualFreightCents'] ?? undefined,
		'actualDutyCents': json['actualDutyCents'] ?? undefined,
		'actualQcCents': json['actualQcCents'] ?? undefined,
		'actualThreeplCents': json['actualThreeplCents'] ?? undefined,
		'sampleRounds': json['sampleRounds'] ?? undefined,
		'qcStatus': json['qcStatus'] ?? undefined,
		'qcNotes': json['qcNotes'] ?? undefined,
		'trackingCode': json['trackingCode'] ?? undefined,
		'notes': json['notes'] ?? undefined,
	};
}
export function UpdateProductionPoRequestToJSON(value?: UpdateProductionPoRequest | null): any {
	if (value == null) return value;
	return {
		'supplierName': value.supplierName,
		'supplierContact': value.supplierContact,
		'freightMode': value.freightMode,
		'status': value.status,
		'actualUnitFobCents': value.actualUnitFobCents,
		'actualToolingCents': value.actualToolingCents,
		'actualSamplesCents': value.actualSamplesCents,
		'actualFreightCents': value.actualFreightCents,
		'actualDutyCents': value.actualDutyCents,
		'actualQcCents': value.actualQcCents,
		'actualThreeplCents': value.actualThreeplCents,
		'sampleRounds': value.sampleRounds,
		'qcStatus': value.qcStatus,
		'qcNotes': value.qcNotes,
		'trackingCode': value.trackingCode,
		'notes': value.notes,
	};
}
