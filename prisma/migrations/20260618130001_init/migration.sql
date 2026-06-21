BEGIN TRY

BEGIN TRAN;

-- CreateTable
CREATE TABLE [dbo].[Flight] (
    [id] NVARCHAR(1000) NOT NULL,
    [flightNumber] NVARCHAR(1000) NOT NULL,
    [departureAirport] NVARCHAR(1000) NOT NULL,
    [arrivalAirport] NVARCHAR(1000) NOT NULL,
    [departureTime] DATETIME2 NOT NULL,
    [arrivalTime] DATETIME2 NOT NULL,
    [airline] NVARCHAR(1000) NOT NULL,
    [price] DECIMAL(10,2) NOT NULL,
    [totalSeats] INT NOT NULL,
    [availableSeats] INT NOT NULL,
    [createdAt] DATETIME2 NOT NULL CONSTRAINT [Flight_createdAt_df] DEFAULT CURRENT_TIMESTAMP,
    [updatedAt] DATETIME2 NOT NULL,
    CONSTRAINT [Flight_pkey] PRIMARY KEY CLUSTERED ([id]),
    CONSTRAINT [Flight_flightNumber_key] UNIQUE NONCLUSTERED ([flightNumber])
);

COMMIT TRAN;

END TRY
BEGIN CATCH

IF @@TRANCOUNT > 0
BEGIN
    ROLLBACK TRAN;
END;
THROW

END CATCH
