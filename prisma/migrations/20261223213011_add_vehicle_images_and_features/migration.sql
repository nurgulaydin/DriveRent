BEGIN TRY

BEGIN TRAN;

-- CreateTable
CREATE TABLE [dbo].[VehicleImage] (
    [id] INT NOT NULL IDENTITY(1,1),
    [vehicleId] INT NOT NULL,
    [imageUrl] NVARCHAR(1000) NOT NULL,
    CONSTRAINT [VehicleImage_pkey] PRIMARY KEY CLUSTERED ([id])
);

-- CreateTable
CREATE TABLE [dbo].[VehicleFeature] (
    [id] INT NOT NULL IDENTITY(1,1),
    [name] NVARCHAR(1000) NOT NULL,
    CONSTRAINT [VehicleFeature_pkey] PRIMARY KEY CLUSTERED ([id]),
    CONSTRAINT [VehicleFeature_name_key] UNIQUE NONCLUSTERED ([name])
);

-- CreateTable
CREATE TABLE [dbo].[VehicleFeatureAssignment] (
    [id] INT NOT NULL IDENTITY(1,1),
    [vehicleId] INT NOT NULL,
    [featureId] INT NOT NULL,
    CONSTRAINT [VehicleFeatureAssignment_pkey] PRIMARY KEY CLUSTERED ([id]),
    CONSTRAINT [VehicleFeatureAssignment_vehicleId_featureId_key] UNIQUE NONCLUSTERED ([vehicleId],[featureId])
);

-- CreateIndex
CREATE NONCLUSTERED INDEX [VehicleImage_vehicleId_idx] ON [dbo].[VehicleImage]([vehicleId]);

-- CreateIndex
CREATE NONCLUSTERED INDEX [VehicleFeatureAssignment_featureId_idx] ON [dbo].[VehicleFeatureAssignment]([featureId]);

-- AddForeignKey
ALTER TABLE [dbo].[VehicleImage] ADD CONSTRAINT [VehicleImage_vehicleId_fkey] FOREIGN KEY ([vehicleId]) REFERENCES [dbo].[Vehicle]([id]) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE [dbo].[VehicleFeatureAssignment] ADD CONSTRAINT [VehicleFeatureAssignment_vehicleId_fkey] FOREIGN KEY ([vehicleId]) REFERENCES [dbo].[Vehicle]([id]) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE [dbo].[VehicleFeatureAssignment] ADD CONSTRAINT [VehicleFeatureAssignment_featureId_fkey] FOREIGN KEY ([featureId]) REFERENCES [dbo].[VehicleFeature]([id]) ON DELETE CASCADE ON UPDATE CASCADE;

COMMIT TRAN;

END TRY
BEGIN CATCH

IF @@TRANCOUNT > 0
BEGIN
    ROLLBACK TRAN;
END;
THROW

END CATCH
