import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { GmpComplianceRecord } from './GmpComplianceRecord.js';
import type { DeviationReport } from './DeviationReport.js';
import type { ReleaseChecklist } from './ReleaseChecklist.js';
import type { PharmaAdvisorSession } from './PharmaAdvisorSession.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace ManufacturingBatch {
  export type PropertyKeys =
    | 'actualYield'
    | 'batchCode'
    | 'createdAt'
    | 'dosageForm'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'plannedQuantity'
    | 'productionStart'
    | 'productSku'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly complianceRecords: GmpComplianceRecord.ObjectSet;
    readonly deviationReports: DeviationReport.ObjectSet;
    readonly releaseChecklists: ReleaseChecklist.ObjectSet;
    readonly session: $SingleLinkAccessor<PharmaAdvisorSession>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ActualYield'
     */
    readonly actualYield: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BatchCode'
     */
    readonly batchCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DosageForm'
     */
    readonly dosageForm: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PlannedQuantity'
     */
    readonly plannedQuantity: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProductionStart'
     */
    readonly productionStart: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProductSku'
     */
    readonly productSku: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ManufacturingBatch, ManufacturingBatch.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ManufacturingBatch.Props = keyof ManufacturingBatch.Props,
  > = $Osdk.Instance<ManufacturingBatch, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ManufacturingBatch.Props = keyof ManufacturingBatch.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ManufacturingBatch extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ManufacturingBatch';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ManufacturingBatch.ObjectSet;
    props: ManufacturingBatch.Props;
    linksType: ManufacturingBatch.Links;
    strictProps: ManufacturingBatch.StrictProps;
    requiredProps: 'entityId';
    apiName: 'ManufacturingBatch';
    description: 'A pharmaceutical production batch tracked through the full lifecycle from raw material intake to release decision.';
    displayName: 'Manufacturing Batch';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      complianceRecords: $ObjectMetadata.Link<GmpComplianceRecord, true>;
      deviationReports: $ObjectMetadata.Link<DeviationReport, true>;
      releaseChecklists: $ObjectMetadata.Link<ReleaseChecklist, true>;
      session: $ObjectMetadata.Link<PharmaAdvisorSession, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ActualYield'
       */
      actualYield: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BatchCode'
       */
      batchCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DosageForm'
       */
      dosageForm: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PlannedQuantity'
       */
      plannedQuantity: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProductionStart'
       */
      productionStart: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProductSku'
       */
      productSku: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ManufacturingBatch';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const ManufacturingBatch = {
  type: 'object',
  apiName: 'ManufacturingBatch',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ManufacturingBatch',
  },
} satisfies ManufacturingBatch & { internalDoNotUseMetadata: { rid: string } } as ManufacturingBatch;
