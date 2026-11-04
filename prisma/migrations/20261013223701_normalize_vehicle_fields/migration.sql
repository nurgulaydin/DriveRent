/*
  Warnings:

  - You are about to drop the column `brand` on the `Vehicle` table. All the data in the column will be lost.
  - You are about to drop the column `category` on the `Vehicle` table. All the data in the column will be lost.
  - You are about to drop the column `fuelType` on the `Vehicle` table. All the data in the column will be lost.
  - You are about to drop the column `model` on the `Vehicle` table. All the data in the column will be lost.
  - You are about to drop the column `transmission` on the `Vehicle` table. All the data in the column will be lost.
  - Added the required column `customerEmail` to the `Reservation` table without a default value. This is not possible if the table is not empty.
  - Added the required column `customerName` to the `Reservation` table without a default value. This is not possible if the table is not empty.
  - Added the required column `brandId` to the `Vehicle` table without a default value. This is not possible if the table is not empty.
  - Added the required column `categoryId` to the `Vehicle` table without a default value. This is not possible if the table is not empty.
  - Added the required column `fuelTypeId` to the `Vehicle` table without a default value. This is not possible if the table is not empty.
  - Added the required column `modelId` to the `Vehicle` table without a default value. This is not possible if the table is not empty.
  - Added the required column `transmissionId` to the `Vehicle` table without a default value. This is not possible if the table is not empty.

*/
BEGIN TRY

BEGIN TRAN;

-- DropForeignKey
ALTER TABLE [dbo].[Reservation] DROP CONSTRAINT [Reservation_vehicleId_fkey];

-- AlterTable
ALTER TABLE [dbo].[Reservation] ADD [customerEmail] NVARCHAR(1000) NOT NULL,
[customerName] NVARCHAR(1000) NOT NULL,
[userId] INT;

-- AlterTable
ALTER TABLE [dbo].[Vehicle] DROP COLUMN [brand],
[category],
[fuelType],
[model],
[transmission];
ALTER TABLE [dbo].[Vehicle] ADD [brandId] INT NOT NULL,
[categoryId] INT NOT NULL,
[fuelTypeId] INT NOT NULL,
[modelId] INT NOT NULL,
[transmissionId] INT NOT NULL;

-- CreateTable
CREATE TABLE [dbo].[Brand] (
    [id] INT NOT NULL IDENTITY(1,1),
    [name] NVARCHAR(1000) NOT NULL,
    CONSTRAINT [Brand_pkey] PRIMARY KEY CLUSTERED ([id]),
    CONSTRAINT [Brand_name_key] UNIQUE NONCLUSTERED ([name])
);

-- CreateTable
CREATE TABLE [dbo].[VehicleModel] (
    [id] INT NOT NULL IDENTITY(1,1),
    [name] NVARCHAR(1000) NOT NULL,
    [brandId] INT NOT NULL,
    CONSTRAINT [VehicleModel_pkey] PRIMARY KEY CLUSTERED ([id]),
    CONSTRAINT [VehicleModel_brandId_name_key] UNIQUE NONCLUSTERED ([brandId],[name])
);

-- CreateTable
CREATE TABLE [dbo].[Category] (
    [id] INT NOT NULL IDENTITY(1,1),
    [name] NVARCHAR(1000) NOT NULL,
    CONSTRAINT [Category_pkey] PRIMARY KEY CLUSTERED ([id]),
    CONSTRAINT [Category_name_key] UNIQUE NONCLUSTERED ([name])
);

-- CreateTable
CREATE TABLE [dbo].[Transmission] (
    [id] INT NOT NULL IDENTITY(1,1),
    [name] NVARCHAR(1000) NOT NULL,
    CONSTRAINT [Transmission_pkey] PRIMARY KEY CLUSTERED ([id]),
    CONSTRAINT [Transmission_name_key] UNIQUE NONCLUSTERED ([name])
);

-- CreateTable
CREATE TABLE [dbo].[FuelType] (
    [id] INT NOT NULL IDENTITY(1,1),
    [name] NVARCHAR(1000) NOT NULL,
    CONSTRAINT [FuelType_pkey] PRIMARY KEY CLUSTERED ([id]),
    CONSTRAINT [FuelType_name_key] UNIQUE NONCLUSTERED ([name])
);

-- CreateIndex
CREATE NONCLUSTERED INDEX [VehicleModel_brandId_idx] ON [dbo].[VehicleModel]([brandId]);

-- CreateIndex
CREATE NONCLUSTERED INDEX [Reservation_userId_idx] ON [dbo].[Reservation]([userId]);

-- CreateIndex
CREATE NONCLUSTERED INDEX [Reservation_startDate_endDate_idx] ON [dbo].[Reservation]([startDate], [endDate]);

-- CreateIndex
CREATE NONCLUSTERED INDEX [Vehicle_brandId_idx] ON [dbo].[Vehicle]([brandId]);

-- CreateIndex
CREATE NONCLUSTERED INDEX [Vehicle_modelId_idx] ON [dbo].[Vehicle]([modelId]);

-- CreateIndex
CREATE NONCLUSTERED INDEX [Vehicle_categoryId_idx] ON [dbo].[Vehicle]([categoryId]);

-- CreateIndex
CREATE NONCLUSTERED INDEX [Vehicle_transmissionId_idx] ON [dbo].[Vehicle]([transmissionId]);

-- CreateIndex
CREATE NONCLUSTERED INDEX [Vehicle_fuelTypeId_idx] ON [dbo].[Vehicle]([fuelTypeId]);

-- CreateIndex
CREATE NONCLUSTERED INDEX [Vehicle_isAvailable_idx] ON [dbo].[Vehicle]([isAvailable]);

-- AddForeignKey
ALTER TABLE [dbo].[Vehicle] ADD CONSTRAINT [Vehicle_brandId_fkey] FOREIGN KEY ([brandId]) REFERENCES [dbo].[Brand]([id]) ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE [dbo].[Vehicle] ADD CONSTRAINT [Vehicle_modelId_fkey] FOREIGN KEY ([modelId]) REFERENCES [dbo].[VehicleModel]([id]) ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE [dbo].[Vehicle] ADD CONSTRAINT [Vehicle_categoryId_fkey] FOREIGN KEY ([categoryId]) REFERENCES [dbo].[Category]([id]) ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE [dbo].[Vehicle] ADD CONSTRAINT [Vehicle_transmissionId_fkey] FOREIGN KEY ([transmissionId]) REFERENCES [dbo].[Transmission]([id]) ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE [dbo].[Vehicle] ADD CONSTRAINT [Vehicle_fuelTypeId_fkey] FOREIGN KEY ([fuelTypeId]) REFERENCES [dbo].[FuelType]([id]) ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE [dbo].[Reservation] ADD CONSTRAINT [Reservation_userId_fkey] FOREIGN KEY ([userId]) REFERENCES [dbo].[User]([id]) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE [dbo].[Reservation] ADD CONSTRAINT [Reservation_vehicleId_fkey] FOREIGN KEY ([vehicleId]) REFERENCES [dbo].[Vehicle]([id]) ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE [dbo].[VehicleModel] ADD CONSTRAINT [VehicleModel_brandId_fkey] FOREIGN KEY ([brandId]) REFERENCES [dbo].[Brand]([id]) ON DELETE NO ACTION ON UPDATE NO ACTION;

COMMIT TRAN;

END TRY
BEGIN CATCH

IF @@TRANCOUNT > 0
BEGIN
    ROLLBACK TRAN;
END;
THROW

END CATCH
