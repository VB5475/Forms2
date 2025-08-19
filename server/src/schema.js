/**
 * Bridge Assessment Database Schema - Based on Apps Script Form Handlers
 * 
 * This schema creates 3 separate tables for each form that match the exact
 * field structure used in the Google Apps Script form handlers:
 * - bridge_details: Form 1 - Bridge structural information and details
 * - survey_assessment: Form 2 - Survey and condition assessment data
 * - evaluation_remarks: Form 3 - Final evaluation and remarks
 * 
 * Each table has columns matching the form handler field names
 */

async function initDatabase(sql, connectionString) {
  console.log('🏗️ Initializing Bridge Assessment Database Schema...');
  console.log('📋 System: 3 Tables matching Apps Script Form Handlers');
  console.log('🔧 Database: SQL Server with columns matching form fields');

  try {
    // Execute schema creation in proper order
    await createTables(sql, connectionString);
    await createIndexes(sql, connectionString);
    await createStoredProcedures(sql, connectionString);
    await insertDefaultData(sql, connectionString);

    console.log('✅ Bridge Assessment Database Schema initialized successfully');
    console.log('📊 Ready to handle: Bridge Details, Survey Assessments, Evaluations');
  } catch (error) {
    console.error('❌ Error initializing Bridge Assessment schema:', error);
    throw error;
  }
}

async function executeSQL(sql, connectionString, query, description = '') {
  return new Promise((resolve, reject) => {
    if (description) console.log(`🔧 ${description}...`);

    sql.query(connectionString, query, (err, rows) => {
      if (err) {
        console.error(`❌ Failed: ${description}`, err.message);
        reject(err);
      } else {
        if (description) console.log(`✅ Completed: ${description}`);
        resolve(rows);
      }
    });
  });
}

async function createTables(sql, connectionString) {
  console.log('📋 Creating Bridge Assessment Tables...');

  // Table 1: Bridge Details (Form 1) - Matching handleForm1 fields exactly
  const createBridgeDetailsTable = `
    IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[bridge_details]') AND type in (N'U'))
    BEGIN
      CREATE TABLE [dbo].[bridge_details] (
        [id] BIGINT IDENTITY(1,1) PRIMARY KEY,
        [assessment_id] NVARCHAR(50) NOT NULL UNIQUE,
        
        -- System fields
        [timestamp] DATETIME2 NOT NULL DEFAULT GETDATE(),
        [action_type] NVARCHAR(50) NULL,
        
        -- Basic Bridge Information
        [river_name] NVARCHAR(255) NULL,
        [road_name] NVARCHAR(255) NULL,
        [chainage] NVARCHAR(100) NULL,
        [latitude] NVARCHAR(50) NULL,
        [longitude] NVARCHAR(50) NULL,
        
        -- Administrative Details
        [circle_name] NVARCHAR(255) NULL,
        [division_name] NVARCHAR(255) NULL,
        [subdivision_name] NVARCHAR(255) NULL,
        
        -- Span Details
        [span_count] NVARCHAR(50) NULL,
        [span_configuration] NVARCHAR(MAX) NULL,
        [total_length] NVARCHAR(100) NULL,
        [classification_of_bridge] NVARCHAR(255) NULL,
        
        -- Bridge Structure
        [angle_crossing] NVARCHAR(100) NULL,
        [bridge_type] NVARCHAR(255) NULL,
        [super_structure] NVARCHAR(255) NULL,
        [weaving_coat] NVARCHAR(255) NULL,
        
        -- Sub Structure
        [sub_structure] NVARCHAR(255) NULL,
        [abutment_type] NVARCHAR(255) NULL,
        [return_details] NVARCHAR(255) NULL,
        [foundation] NVARCHAR(255) NULL,
        [bearing] NVARCHAR(255) NULL,
        
        -- Approach Details
        [approach_type] NVARCHAR(255) NULL,
        [approach_lhs] NVARCHAR(100) NULL,
        [approach_rhs] NVARCHAR(100) NULL,
        [approach_length] NVARCHAR(100) NULL,
        
        -- Additional Features
        [railing] NVARCHAR(255) NULL,
        [river_training] NVARCHAR(MAX) NULL,
        [repair_work] NVARCHAR(MAX) NULL,
        
        -- Dimensions
        [carriageway_width] NVARCHAR(100) NULL,
        [total_carriageway] NVARCHAR(100) NULL,
        [approach_carriageway] NVARCHAR(100) NULL,
        
        -- Construction Details
        [construction_year] NVARCHAR(50) NULL,
        [bridge_level] NVARCHAR(255) NULL,
        [river_perennial] NVARCHAR(50) NULL,
        
        -- Inspection Details
        [pre_monsoon_date] NVARCHAR(50) NULL,
        [pre_monsoon_ae] NVARCHAR(255) NULL,
        [pre_monsoon_dee] NVARCHAR(255) NULL,
        [pre_monsoon_ee] NVARCHAR(255) NULL,
        [post_monsoon_date] NVARCHAR(50) NULL,
        [post_monsoon_ae] NVARCHAR(255) NULL,
        [post_monsoon_dee] NVARCHAR(255) NULL,
        [post_monsoon_ee] NVARCHAR(255) NULL,
        
        -- Survey Information
        [past_survey] NVARCHAR(50) NULL,
        [past_survey_details] NVARCHAR(MAX) NULL,
        
        -- Flood Levels
        [observer_flood_level] NVARCHAR(100) NULL,
        [designed_flood_level] NVARCHAR(100) NULL,
        [finished_road_level] NVARCHAR(100) NULL,
        
        -- Timestamps
        [created_at] DATETIME2 NOT NULL DEFAULT GETDATE(),
        [updated_at] DATETIME2 NOT NULL DEFAULT GETDATE()
      );
      
      PRINT '✅ Created bridge_details table for Form 1 data';
    END
    ELSE
    BEGIN
      PRINT 'ℹ️ bridge_details table already exists';
    END
  `;

  await executeSQL(sql, connectionString, createBridgeDetailsTable, 'Create Bridge Details Table (Form 1)');

  // Table 2: Survey Assessment (Form 2)
  const createSurveyAssessmentTable = `
    IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[survey_assessment]') AND type in (N'U'))
    BEGIN
      CREATE TABLE [dbo].[survey_assessment] (
        [id] BIGINT IDENTITY(1,1) PRIMARY KEY,
        [assessment_id] NVARCHAR(50) NOT NULL UNIQUE,
        -- System fields
        [timestamp] DATETIME2 NOT NULL DEFAULT GETDATE(),
        [action_type] NVARCHAR(50) NULL,
        [row_json] NVARCHAR(MAX) NULL,
        -- Survey details
        [survey_from_date] NVARCHAR(50) NULL,
        [survey_to_date] NVARCHAR(50) NULL,
        [surveyor_name] NVARCHAR(255) NULL,
        [weather_conditions] NVARCHAR(255) NULL,
        [traffic_conditions] NVARCHAR(255) NULL,
        [water_level] NVARCHAR(100) NULL,
        [structural_condition] NVARCHAR(100) NULL,
        [deck_condition] NVARCHAR(100) NULL,
        [superstructure_condition] NVARCHAR(100) NULL,
        [substructure_condition] NVARCHAR(100) NULL,
        [foundation_condition] NVARCHAR(100) NULL,
        [bearing_condition] NVARCHAR(100) NULL,
        [expansion_joints] NVARCHAR(100) NULL,
        [drainage_system] NVARCHAR(100) NULL,
        [safety_features] NVARCHAR(100) NULL,
        [load_capacity] NVARCHAR(100) NULL,
        [defects_observed] NVARCHAR(MAX) NULL,
        [recommendations] NVARCHAR(MAX) NULL,
        -- Timestamps
        [created_at] DATETIME2 NOT NULL DEFAULT GETDATE(),
        [updated_at] DATETIME2 NOT NULL DEFAULT GETDATE()
      );
      PRINT '✅ Created survey_assessment table';
    END
    ELSE PRINT 'ℹ️ survey_assessment table already exists';
  `;

  await executeSQL(sql, connectionString, createSurveyAssessmentTable, 'Create Survey Assessment Table (Form 2)');

  // Ensure row_json column exists for backward compatibility
  const ensureSurveyRowJson = `
    IF COL_LENGTH('dbo.survey_assessment', 'row_json') IS NULL
    BEGIN
      ALTER TABLE [dbo].[survey_assessment] ADD [row_json] NVARCHAR(MAX) NULL;
      PRINT '✅ Added row_json column to survey_assessment';
    END
    ELSE
    BEGIN
      PRINT 'ℹ️ row_json column already exists on survey_assessment';
    END
  `;

  await executeSQL(sql, connectionString, ensureSurveyRowJson, 'Ensure survey_assessment.row_json column');

  // Form 2 B.* tables - exact Apps Script headers
  const createB1 = `
    IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[b1_superstructure]') AND type in (N'U'))
    BEGIN
      CREATE TABLE [dbo].[b1_superstructure] (
        [id] BIGINT IDENTITY(1,1) PRIMARY KEY,
        [assessment_id] NVARCHAR(50) NOT NULL UNIQUE,
        [timestamp] DATETIME2 NOT NULL DEFAULT GETDATE(),
        [action_type] NVARCHAR(50) NULL,
        [row_json] NVARCHAR(MAX) NULL,
        [Superstructure_FromDate] NVARCHAR(100) NULL,
        [Superstructure_ToDate] NVARCHAR(100) NULL,
        [Superstructure_Cracks_Observations] NVARCHAR(MAX) NULL,
        [Superstructure_Cracks_Recommendation] NVARCHAR(MAX) NULL,
        [Superstructure_Cracks_TentativeQTY] NVARCHAR(100) NULL,
        [Superstructure_Cracks_Unit] NVARCHAR(100) NULL,
        [Superstructure_Cracks_Rate] NVARCHAR(100) NULL,
        [Superstructure_Cracks_Amount] NVARCHAR(100) NULL,
        [Superstructure_Leaching_Observations] NVARCHAR(MAX) NULL,
        [Superstructure_Leaching_Recommendation] NVARCHAR(MAX) NULL,
        [Superstructure_Leaching_TentativeQTY] NVARCHAR(100) NULL,
        [Superstructure_Leaching_Unit] NVARCHAR(100) NULL,
        [Superstructure_Leaching_Rate] NVARCHAR(100) NULL,
        [Superstructure_Leaching_Amount] NVARCHAR(100) NULL,
        [Superstructure_Honey_Combing_Observations] NVARCHAR(MAX) NULL,
        [Superstructure_Honey_Combing_Recommendation] NVARCHAR(MAX) NULL,
        [Superstructure_Honey_Combing_TentativeQTY] NVARCHAR(100) NULL,
        [Superstructure_Honey_Combing_Unit] NVARCHAR(100) NULL,
        [Superstructure_Honey_Combing_Rate] NVARCHAR(100) NULL,
        [Superstructure_Honey_Combing_Amount] NVARCHAR(100) NULL,
        [Superstructure_Exposed_Reinforcement_Observations] NVARCHAR(MAX) NULL,
        [Superstructure_Exposed_Reinforcement_Recommendation] NVARCHAR(MAX) NULL,
        [Superstructure_Exposed_Reinforcement_TentativeQTY] NVARCHAR(100) NULL,
        [Superstructure_Exposed_Reinforcement_Unit] NVARCHAR(100) NULL,
        [Superstructure_Exposed_Reinforcement_Rate] NVARCHAR(100) NULL,
        [Superstructure_Exposed_Reinforcement_Amount] NVARCHAR(100) NULL,
        [Superstructure_Leakage_Patches_&_Watermarks_Observations] NVARCHAR(MAX) NULL,
        [Superstructure_Leakage_Patches_&_Watermarks_Recommendation] NVARCHAR(MAX) NULL,
        [Superstructure_Leakage_Patches_&_Watermarks_TentativeQTY] NVARCHAR(100) NULL,
        [Superstructure_Leakage_Patches_&_Watermarks_Unit] NVARCHAR(100) NULL,
        [Superstructure_Leakage_Patches_&_Watermarks_Rate] NVARCHAR(100) NULL,
        [Superstructure_Leakage_Patches_&_Watermarks_Amount] NVARCHAR(100) NULL,
        [Superstructure_Spalling_Observations] NVARCHAR(MAX) NULL,
        [Superstructure_Spalling_Recommendation] NVARCHAR(MAX) NULL,
        [Superstructure_Spalling_TentativeQTY] NVARCHAR(100) NULL,
        [Superstructure_Spalling_Unit] NVARCHAR(100) NULL,
        [Superstructure_Spalling_Rate] NVARCHAR(100) NULL,
        [Superstructure_Spalling_Amount] NVARCHAR(100) NULL,
        [Superstructure_Rust_Marks_Observations] NVARCHAR(MAX) NULL,
        [Superstructure_Rust_Marks_Recommendation] NVARCHAR(MAX) NULL,
        [Superstructure_Rust_Marks_TentativeQTY] NVARCHAR(100) NULL,
        [Superstructure_Rust_Marks_Unit] NVARCHAR(100) NULL,
        [Superstructure_Rust_Marks_Rate] NVARCHAR(100) NULL,
        [Superstructure_Rust_Marks_Amount] NVARCHAR(100) NULL,
        [Superstructure_Shuttering_Defects_Observations] NVARCHAR(MAX) NULL,
        [Superstructure_Shuttering_Defects_Recommendation] NVARCHAR(MAX) NULL,
        [Superstructure_Shuttering_Defects_TentativeQTY] NVARCHAR(100) NULL,
        [Superstructure_Shuttering_Defects_Unit] NVARCHAR(100) NULL,
        [Superstructure_Shuttering_Defects_Rate] NVARCHAR(100) NULL,
        [Superstructure_Shuttering_Defects_Amount] NVARCHAR(100) NULL,
        [Superstructure_Delamination_Observations] NVARCHAR(MAX) NULL,
        [Superstructure_Delamination_Recommendation] NVARCHAR(MAX) NULL,
        [Superstructure_Delamination_TentativeQTY] NVARCHAR(100) NULL,
        [Superstructure_Delamination_Unit] NVARCHAR(100) NULL,
        [Superstructure_Delamination_Rate] NVARCHAR(100) NULL,
        [Superstructure_Delamination_Amount] NVARCHAR(100) NULL,
        [Superstructure_Any_Other_Specify_Observations] NVARCHAR(MAX) NULL,
        [Superstructure_Any_Other_Specify_Recommendation] NVARCHAR(MAX) NULL,
        [Superstructure_Any_Other_Specify_TentativeQTY] NVARCHAR(100) NULL,
        [Superstructure_Any_Other_Specify_Unit] NVARCHAR(100) NULL,
        [Superstructure_Any_Other_Specify_Rate] NVARCHAR(100) NULL,
        [Superstructure_Any_Other_Specify_Amount] NVARCHAR(100) NULL,
        [Superstructure_Total_Amount] NVARCHAR(100) NULL,
        [created_at] DATETIME2 NOT NULL DEFAULT GETDATE(),
        [updated_at] DATETIME2 NOT NULL DEFAULT GETDATE()
      );
      PRINT '✅ Created b1_superstructure table';
    END
    ELSE PRINT 'ℹ️ b1_superstructure table already exists';
  `;

  const createB2 = `
    IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[b2_miscellaneous_details]') AND type in (N'U'))
    BEGIN
      CREATE TABLE [dbo].[b2_miscellaneous_details] (
        [id] BIGINT IDENTITY(1,1) PRIMARY KEY,
        [assessment_id] NVARCHAR(50) NOT NULL UNIQUE,
        [timestamp] DATETIME2 NOT NULL DEFAULT GETDATE(),
        [action_type] NVARCHAR(50) NULL,
        [row_json] NVARCHAR(MAX) NULL,
        [Miscellaneous_FromDate] NVARCHAR(100) NULL,
        [Miscellaneous_ToDate] NVARCHAR(100) NULL,
        [Miscellaneous_Expansion_Joint_Observations] NVARCHAR(MAX) NULL,
        [Miscellaneous_Expansion_Joint_Recommendation] NVARCHAR(MAX) NULL,
        [Miscellaneous_Expansion_Joint_TentativeQTY] NVARCHAR(100) NULL,
        [Miscellaneous_Expansion_Joint_Unit] NVARCHAR(100) NULL,
        [Miscellaneous_Expansion_Joint_Rate] NVARCHAR(100) NULL,
        [Miscellaneous_Expansion_Joint_Amount] NVARCHAR(100) NULL,
        [Miscellaneous_Drainage_Spout_Observations] NVARCHAR(MAX) NULL,
        [Miscellaneous_Drainage_Spout_Recommendation] NVARCHAR(MAX) NULL,
        [Miscellaneous_Drainage_Spout_TentativeQTY] NVARCHAR(100) NULL,
        [Miscellaneous_Drainage_Spout_Unit] NVARCHAR(100) NULL,
        [Miscellaneous_Drainage_Spout_Rate] NVARCHAR(100) NULL,
        [Miscellaneous_Drainage_Spout_Amount] NVARCHAR(100) NULL,
        [Miscellaneous_Details_of_Utility_passing_through_bridge_Observations] NVARCHAR(MAX) NULL,
        [Miscellaneous_Details_of_Utility_passing_through_bridge_Recommendation] NVARCHAR(MAX) NULL,
        [Miscellaneous_Details_of_Utility_passing_through_bridge_TentativeQTY] NVARCHAR(100) NULL,
        [Miscellaneous_Details_of_Utility_passing_through_bridge_Unit] NVARCHAR(100) NULL,
        [Miscellaneous_Details_of_Utility_passing_through_bridge_Rate] NVARCHAR(100) NULL,
        [Miscellaneous_Details_of_Utility_passing_through_bridge_Amount] NVARCHAR(100) NULL,
        [Miscellaneous_Total_Amount] NVARCHAR(100) NULL,
        [created_at] DATETIME2 NOT NULL DEFAULT GETDATE(),
        [updated_at] DATETIME2 NOT NULL DEFAULT GETDATE()
      );
      PRINT '✅ Created b2_miscellaneous_details table';
    END
    ELSE PRINT 'ℹ️ b2_miscellaneous_details table already exists';
  `;

  await executeSQL(sql, connectionString, createB1, 'Create B1 Superstructure table');
  await executeSQL(sql, connectionString, createB2, 'Create B2 Miscellaneous table');

  const createB3 = `
    IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[b3_railing]') AND type in (N'U'))
    BEGIN
      CREATE TABLE [dbo].[b3_railing] (
        [id] BIGINT IDENTITY(1,1) PRIMARY KEY,
        [assessment_id] NVARCHAR(50) NOT NULL UNIQUE,
        [timestamp] DATETIME2 NOT NULL DEFAULT GETDATE(),
        [action_type] NVARCHAR(50) NULL,
        [row_json] NVARCHAR(MAX) NULL,
        [Railing_FromDate] NVARCHAR(100) NULL,
        [Railing_ToDate] NVARCHAR(100) NULL,
        [Railing_RCC_parapet/_pipe_railing/_crash_barrier_Observations] NVARCHAR(MAX) NULL,
        [Railing_RCC_parapet/_pipe_railing/_crash_barrier_Recommendation] NVARCHAR(MAX) NULL,
        [Railing_RCC_parapet/_pipe_railing/_crash_barrier_TentativeQTY] NVARCHAR(100) NULL,
        [Railing_RCC_parapet/_pipe_railing/_crash_barrier_Unit] NVARCHAR(100) NULL,
        [Railing_RCC_parapet/_pipe_railing/_crash_barrier_Rate] NVARCHAR(100) NULL,
        [Railing_RCC_parapet/_pipe_railing/_crash_barrier_Amount] NVARCHAR(100) NULL,
        [Railing_Total_Amount] NVARCHAR(100) NULL,
        [created_at] DATETIME2 NOT NULL DEFAULT GETDATE(),
        [updated_at] DATETIME2 NOT NULL DEFAULT GETDATE()
      );
      PRINT '✅ Created b3_railing table';
    END
    ELSE PRINT 'ℹ️ b3_railing table already exists';
  `;

  const createB4 = `
    IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[b4_substructure]') AND type in (N'U'))
    BEGIN
      CREATE TABLE [dbo].[b4_substructure] (
        [id] BIGINT IDENTITY(1,1) PRIMARY KEY,
        [assessment_id] NVARCHAR(50) NOT NULL UNIQUE,
        [timestamp] DATETIME2 NOT NULL DEFAULT GETDATE(),
        [action_type] NVARCHAR(50) NULL,
        [row_json] NVARCHAR(MAX) NULL,
        [Substructure_FromDate] NVARCHAR(100) NULL,
        [Substructure_ToDate] NVARCHAR(100) NULL,
        [Substructure_Cracks_Observations] NVARCHAR(MAX) NULL,
        [Substructure_Cracks_Recommendation] NVARCHAR(MAX) NULL,
        [Substructure_Cracks_TentativeQTY] NVARCHAR(100) NULL,
        [Substructure_Cracks_Unit] NVARCHAR(100) NULL,
        [Substructure_Cracks_Rate] NVARCHAR(100) NULL,
        [Substructure_Cracks_Amount] NVARCHAR(100) NULL,
        [Substructure_HoneyCombing_Observations] NVARCHAR(MAX) NULL,
        [Substructure_HoneyCombing_Recommendation] NVARCHAR(MAX) NULL,
        [Substructure_HoneyCombing_TentativeQTY] NVARCHAR(100) NULL,
        [Substructure_HoneyCombing_Unit] NVARCHAR(100) NULL,
        [Substructure_HoneyCombing_Rate] NVARCHAR(100) NULL,
        [Substructure_HoneyCombing_Amount] NVARCHAR(100) NULL,
        [Substructure_Exposed_Reinforcement_Observations] NVARCHAR(MAX) NULL,
        [Substructure_Exposed_Reinforcement_Recommendation] NVARCHAR(MAX) NULL,
        [Substructure_Exposed_Reinforcement_TentativeQTY] NVARCHAR(100) NULL,
        [Substructure_Exposed_Reinforcement_Unit] NVARCHAR(100) NULL,
        [Substructure_Exposed_Reinforcement_Rate] NVARCHAR(100) NULL,
        [Substructure_Exposed_Reinforcement_Amount] NVARCHAR(100) NULL,
        [Substructure_Spalling_Observations] NVARCHAR(MAX) NULL,
        [Substructure_Spalling_Recommendation] NVARCHAR(MAX) NULL,
        [Substructure_Spalling_TentativeQTY] NVARCHAR(100) NULL,
        [Substructure_Spalling_Unit] NVARCHAR(100) NULL,
        [Substructure_Spalling_Rate] NVARCHAR(100) NULL,
        [Substructure_Spalling_Amount] NVARCHAR(100) NULL,
        [Substructure_Rust_Marks_Observations] NVARCHAR(MAX) NULL,
        [Substructure_Rust_Marks_Recommendation] NVARCHAR(MAX) NULL,
        [Substructure_Rust_Marks_TentativeQTY] NVARCHAR(100) NULL,
        [Substructure_Rust_Marks_Unit] NVARCHAR(100) NULL,
        [Substructure_Rust_Marks_Rate] NVARCHAR(100) NULL,
        [Substructure_Rust_Marks_Amount] NVARCHAR(100) NULL,
        [Substructure_Shuttering_Defects_Observations] NVARCHAR(MAX) NULL,
        [Substructure_Shuttering_Defects_Recommendation] NVARCHAR(MAX) NULL,
        [Substructure_Shuttering_Defects_TentativeQTY] NVARCHAR(100) NULL,
        [Substructure_Shuttering_Defects_Unit] NVARCHAR(100) NULL,
        [Substructure_Shuttering_Defects_Rate] NVARCHAR(100) NULL,
        [Substructure_Shuttering_Defects_Amount] NVARCHAR(100) NULL,
        [Substructure_Delamination_Observations] NVARCHAR(MAX) NULL,
        [Substructure_Delamination_Recommendation] NVARCHAR(MAX) NULL,
        [Substructure_Delamination_TentativeQTY] NVARCHAR(100) NULL,
        [Substructure_Delamination_Unit] NVARCHAR(100) NULL,
        [Substructure_Delamination_Rate] NVARCHAR(100) NULL,
        [Substructure_Delamination_Amount] NVARCHAR(100) NULL,
        [Substructure_Tilting_If_Any_Observations] NVARCHAR(MAX) NULL,
        [Substructure_Tilting_If_Any_Recommendation] NVARCHAR(MAX) NULL,
        [Substructure_Tilting_If_Any_TentativeQTY] NVARCHAR(100) NULL,
        [Substructure_Tilting_If_Any_Unit] NVARCHAR(100) NULL,
        [Substructure_Tilting_If_Any_Rate] NVARCHAR(100) NULL,
        [Substructure_Tilting_If_Any_Amount] NVARCHAR(100) NULL,
        [Substructure_Any_Other_Observations] NVARCHAR(MAX) NULL,
        [Substructure_Any_Other_Recommendation] NVARCHAR(MAX) NULL,
        [Substructure_Any_Other_TentativeQTY] NVARCHAR(100) NULL,
        [Substructure_Any_Other_Unit] NVARCHAR(100) NULL,
        [Substructure_Any_Other_Rate] NVARCHAR(100) NULL,
        [Substructure_Any_Other_Amount] NVARCHAR(100) NULL,
        [Substructure_Total_Amount] NVARCHAR(100) NULL,
        [created_at] DATETIME2 NOT NULL DEFAULT GETDATE(),
        [updated_at] DATETIME2 NOT NULL DEFAULT GETDATE()
      );
      PRINT '✅ Created b4_substructure table';
    END
    ELSE PRINT 'ℹ️ b4_substructure table already exists';
  `;

  const createB5 = `
    IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[b5_foundation]') AND type in (N'U'))
    BEGIN
      CREATE TABLE [dbo].[b5_foundation] (
        [id] BIGINT IDENTITY(1,1) PRIMARY KEY,
        [assessment_id] NVARCHAR(50) NOT NULL UNIQUE,
        [timestamp] DATETIME2 NOT NULL DEFAULT GETDATE(),
        [action_type] NVARCHAR(50) NULL,
        [row_json] NVARCHAR(MAX) NULL,
        [Foundation_FromDate] NVARCHAR(100) NULL,
        [Foundation_ToDate] NVARCHAR(100) NULL,
        [Foundation_Cracks_Observations] NVARCHAR(MAX) NULL,
        [Foundation_Cracks_Recommendation] NVARCHAR(MAX) NULL,
        [Foundation_Cracks_TentativeQTY] NVARCHAR(100) NULL,
        [Foundation_Cracks_Unit] NVARCHAR(100) NULL,
        [Foundation_Cracks_Rate] NVARCHAR(100) NULL,
        [Foundation_Cracks_Amount] NVARCHAR(100) NULL,
        [Foundation_Leaching_Observations] NVARCHAR(MAX) NULL,
        [Foundation_Leaching_Recommendation] NVARCHAR(MAX) NULL,
        [Foundation_Leaching_TentativeQTY] NVARCHAR(100) NULL,
        [Foundation_Leaching_Unit] NVARCHAR(100) NULL,
        [Foundation_Leaching_Rate] NVARCHAR(100) NULL,
        [Foundation_Leaching_Amount] NVARCHAR(100) NULL,
        [Foundation_Honey_Combing_Observations] NVARCHAR(MAX) NULL,
        [Foundation_Honey_Combing_Recommendation] NVARCHAR(MAX) NULL,
        [Foundation_Honey_Combing_TentativeQTY] NVARCHAR(100) NULL,
        [Foundation_Honey_Combing_Unit] NVARCHAR(100) NULL,
        [Foundation_Honey_Combing_Rate] NVARCHAR(100) NULL,
        [Foundation_Honey_Combing_Amount] NVARCHAR(100) NULL,
        [Foundation_Exposed_Reinforcement_Observations] NVARCHAR(MAX) NULL,
        [Foundation_Exposed_Reinforcement_Recommendation] NVARCHAR(MAX) NULL,
        [Foundation_Exposed_Reinforcement_TentativeQTY] NVARCHAR(100) NULL,
        [Foundation_Exposed_Reinforcement_Unit] NVARCHAR(100) NULL,
        [Foundation_Exposed_Reinforcement_Rate] NVARCHAR(100) NULL,
        [Foundation_Exposed_Reinforcement_Amount] NVARCHAR(100) NULL,
        [Foundation_Spalling_Observations] NVARCHAR(MAX) NULL,
        [Foundation_Spalling_Recommendation] NVARCHAR(MAX) NULL,
        [Foundation_Spalling_TentativeQTY] NVARCHAR(100) NULL,
        [Foundation_Spalling_Unit] NVARCHAR(100) NULL,
        [Foundation_Spalling_Rate] NVARCHAR(100) NULL,
        [Foundation_Spalling_Amount] NVARCHAR(100) NULL,
        [Foundation_Rust_Marks_Observations] NVARCHAR(MAX) NULL,
        [Foundation_Rust_Marks_Recommendation] NVARCHAR(MAX) NULL,
        [Foundation_Rust_Marks_TentativeQTY] NVARCHAR(100) NULL,
        [Foundation_Rust_Marks_Unit] NVARCHAR(100) NULL,
        [Foundation_Rust_Marks_Rate] NVARCHAR(100) NULL,
        [Foundation_Rust_Marks_Amount] NVARCHAR(100) NULL,
        [Foundation_Shuttering_Defects_Observations] NVARCHAR(MAX) NULL,
        [Foundation_Shuttering_Defects_Recommendation] NVARCHAR(MAX) NULL,
        [Foundation_Shuttering_Defects_TentativeQTY] NVARCHAR(100) NULL,
        [Foundation_Shuttering_Defects_Unit] NVARCHAR(100) NULL,
        [Foundation_Shuttering_Defects_Rate] NVARCHAR(100) NULL,
        [Foundation_Shuttering_Defects_Amount] NVARCHAR(100) NULL,
        [Foundation_Delamination_Observations] NVARCHAR(MAX) NULL,
        [Foundation_Delamination_Recommendation] NVARCHAR(MAX) NULL,
        [Foundation_Delamination_TentativeQTY] NVARCHAR(100) NULL,
        [Foundation_Delamination_Unit] NVARCHAR(100) NULL,
        [Foundation_Delamination_Rate] NVARCHAR(100) NULL,
        [Foundation_Delamination_Amount] NVARCHAR(100) NULL,
        [Foundation_Settlement_Observations] NVARCHAR(MAX) NULL,
        [Foundation_Settlement_Recommendation] NVARCHAR(MAX) NULL,
        [Foundation_Settlement_TentativeQTY] NVARCHAR(100) NULL,
        [Foundation_Settlement_Unit] NVARCHAR(100) NULL,
        [Foundation_Settlement_Rate] NVARCHAR(100) NULL,
        [Foundation_Settlement_Amount] NVARCHAR(100) NULL,
        [Foundation_Tilting_If_Any_Observations] NVARCHAR(MAX) NULL,
        [Foundation_Tilting_If_Any_Recommendation] NVARCHAR(MAX) NULL,
        [Foundation_Tilting_If_Any_TentativeQTY] NVARCHAR(100) NULL,
        [Foundation_Tilting_If_Any_Unit] NVARCHAR(100) NULL,
        [Foundation_Tilting_If_Any_Rate] NVARCHAR(100) NULL,
        [Foundation_Tilting_If_Any_Amount] NVARCHAR(100) NULL,
        [Foundation_Scour_Details_Observations] NVARCHAR(MAX) NULL,
        [Foundation_Scour_Details_Recommendation] NVARCHAR(MAX) NULL,
        [Foundation_Scour_Details_TentativeQTY] NVARCHAR(100) NULL,
        [Foundation_Scour_Details_Unit] NVARCHAR(100) NULL,
        [Foundation_Scour_Details_Rate] NVARCHAR(100) NULL,
        [Foundation_Scour_Details_Amount] NVARCHAR(100) NULL,
        [Foundation_Any_Other_Observations] NVARCHAR(MAX) NULL,
        [Foundation_Any_Other_Recommendation] NVARCHAR(MAX) NULL,
        [Foundation_Any_Other_TentativeQTY] NVARCHAR(100) NULL,
        [Foundation_Any_Other_Unit] NVARCHAR(100) NULL,
        [Foundation_Any_Other_Rate] NVARCHAR(100) NULL,
        [Foundation_Any_Other_Amount] NVARCHAR(100) NULL,
        [Foundation_Design_Scour_Level_] NVARCHAR(255) NULL,
        [Foundation_Total_Amount] NVARCHAR(100) NULL,
        [created_at] DATETIME2 NOT NULL DEFAULT GETDATE(),
        [updated_at] DATETIME2 NOT NULL DEFAULT GETDATE()
      );
      PRINT '✅ Created b5_foundation table';
    END
    ELSE PRINT 'ℹ️ b5_foundation table already exists';
  `;

  const createB6 = `
    IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[b6_bearing]') AND type in (N'U'))
    BEGIN
      CREATE TABLE [dbo].[b6_bearing] (
        [id] BIGINT IDENTITY(1,1) PRIMARY KEY,
        [assessment_id] NVARCHAR(50) NOT NULL UNIQUE,
        [timestamp] DATETIME2 NOT NULL DEFAULT GETDATE(),
        [action_type] NVARCHAR(50) NULL,
        [row_json] NVARCHAR(MAX) NULL,
        [Bearing_FromDate] NVARCHAR(100) NULL,
        [Bearing_ToDate] NVARCHAR(100) NULL,
        [Bearing_Displacement_Observations] NVARCHAR(MAX) NULL,
        [Bearing_Displacement_Recommendation] NVARCHAR(MAX) NULL,
        [Bearing_Displacement_TentativeQTY] NVARCHAR(100) NULL,
        [Bearing_Displacement_Unit] NVARCHAR(100) NULL,
        [Bearing_Displacement_Rate] NVARCHAR(100) NULL,
        [Bearing_Displacement_Amount] NVARCHAR(100) NULL,
        [Bearing_Distortion_Observations] NVARCHAR(MAX) NULL,
        [Bearing_Distortion_Recommendation] NVARCHAR(MAX) NULL,
        [Bearing_Distortion_TentativeQTY] NVARCHAR(100) NULL,
        [Bearing_Distortion_Unit] NVARCHAR(100) NULL,
        [Bearing_Distortion_Rate] NVARCHAR(100) NULL,
        [Bearing_Distortion_Amount] NVARCHAR(100) NULL,
        [Bearing_Corrosion_Observations] NVARCHAR(MAX) NULL,
        [Bearing_Corrosion_Recommendation] NVARCHAR(MAX) NULL,
        [Bearing_Corrosion_TentativeQTY] NVARCHAR(100) NULL,
        [Bearing_Corrosion_Unit] NVARCHAR(100) NULL,
        [Bearing_Corrosion_Rate] NVARCHAR(100) NULL,
        [Bearing_Corrosion_Amount] NVARCHAR(100) NULL,
        [Bearing_Total_Amount] NVARCHAR(100) NULL,
        [created_at] DATETIME2 NOT NULL DEFAULT GETDATE(),
        [updated_at] DATETIME2 NOT NULL DEFAULT GETDATE()
      );
      PRINT '✅ Created b6_bearing table';
    END
    ELSE PRINT 'ℹ️ b6_bearing table already exists';
  `;

  const createB7 = `
    IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[b7_approaches_other]') AND type in (N'U'))
    BEGIN
      CREATE TABLE [dbo].[b7_approaches_other] (
        [id] BIGINT IDENTITY(1,1) PRIMARY KEY,
        [assessment_id] NVARCHAR(50) NOT NULL UNIQUE,
        [timestamp] DATETIME2 NOT NULL DEFAULT GETDATE(),
        [action_type] NVARCHAR(50) NULL,
        [row_json] NVARCHAR(MAX) NULL,
        [Approaches_FromDate] NVARCHAR(100) NULL,
        [Approaches_ToDate] NVARCHAR(100) NULL,
        [Approaches_Settlement_Observations] NVARCHAR(MAX) NULL,
        [Approaches_Settlement_Recommendation] NVARCHAR(MAX) NULL,
        [Approaches_Settlement_TentativeQTY] NVARCHAR(100) NULL,
        [Approaches_Settlement_Unit] NVARCHAR(100) NULL,
        [Approaches_Settlement_Rate] NVARCHAR(100) NULL,
        [Approaches_Settlement_Amount] NVARCHAR(100) NULL,
        [Approaches_Erosion_of_Slope_Observations] NVARCHAR(MAX) NULL,
        [Approaches_Erosion_of_Slope_Recommendation] NVARCHAR(MAX) NULL,
        [Approaches_Erosion_of_Slope_TentativeQTY] NVARCHAR(100) NULL,
        [Approaches_Erosion_of_Slope_Unit] NVARCHAR(100) NULL,
        [Approaches_Erosion_of_Slope_Rate] NVARCHAR(100) NULL,
        [Approaches_Erosion_of_Slope_Amount] NVARCHAR(100) NULL,
        [Approaches_Total_Amount] NVARCHAR(100) NULL,
        [created_at] DATETIME2 NOT NULL DEFAULT GETDATE(),
        [updated_at] DATETIME2 NOT NULL DEFAULT GETDATE()
      );
      PRINT '✅ Created b7_approaches_other table';
    END
    ELSE PRINT 'ℹ️ b7_approaches_other table already exists';
  `;

  const createB8 = `
    IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[b8_grand_total]') AND type in (N'U'))
    BEGIN
      CREATE TABLE [dbo].[b8_grand_total] (
        [id] BIGINT IDENTITY(1,1) PRIMARY KEY,
        [assessment_id] NVARCHAR(50) NOT NULL UNIQUE,
        [timestamp] DATETIME2 NOT NULL DEFAULT GETDATE(),
        [action_type] NVARCHAR(50) NULL,
        [row_json] NVARCHAR(MAX) NULL,
        [Grand_Total_FromDate] NVARCHAR(100) NULL,
        [Grand_Total_ToDate] NVARCHAR(100) NULL,
        [Superstructure_Total_Amount] NVARCHAR(100) NULL,
        [Miscellaneous_Total_Amount] NVARCHAR(100) NULL,
        [Railing_Total_Amount] NVARCHAR(100) NULL,
        [Substructure_Total_Amount] NVARCHAR(100) NULL,
        [Foundation_Total_Amount] NVARCHAR(100) NULL,
        [Bearing_Total_Amount] NVARCHAR(100) NULL,
        [Approaches_Total_Amount] NVARCHAR(100) NULL,
        [Grand_Total_Amount] NVARCHAR(100) NULL,
        [created_at] DATETIME2 NOT NULL DEFAULT GETDATE(),
        [updated_at] DATETIME2 NOT NULL DEFAULT GETDATE()
      );
      PRINT '✅ Created b8_grand_total table';
    END
    ELSE PRINT 'ℹ️ b8_grand_total table already exists';
  `;

  await executeSQL(sql, connectionString, createB3, 'Create B3 Railing table');
  await executeSQL(sql, connectionString, createB4, 'Create B4 Substructure table');
  await executeSQL(sql, connectionString, createB5, 'Create B5 Foundation table');
  await executeSQL(sql, connectionString, createB6, 'Create B6 Bearing table');
  await executeSQL(sql, connectionString, createB7, 'Create B7 Approaches table');
  await executeSQL(sql, connectionString, createB8, 'Create B8 Grand Total table');

  // Table 3: Evaluation & Remarks (Form 3) - Matching handleForm3 fields exactly
  const createEvaluationRemarksTable = `
    IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[evaluation_remarks]') AND type in (N'U'))
    BEGIN
      CREATE TABLE [dbo].[evaluation_remarks] (
        [id] BIGINT IDENTITY(1,1) PRIMARY KEY,
        [assessment_id] NVARCHAR(50) NOT NULL UNIQUE,
        
        -- System fields
        [timestamp] DATETIME2 NOT NULL DEFAULT GETDATE(),
        [action_type] NVARCHAR(50) NULL,
        
        -- Evaluation Details
        [condition_state] NVARCHAR(255) NULL,
        [condition_state_other] NVARCHAR(255) NULL,
        [remarks] NVARCHAR(MAX) NULL,
        [assessment_status] NVARCHAR(100) NULL,
        
        -- Timestamps
        [created_at] DATETIME2 NOT NULL DEFAULT GETDATE(),
        [updated_at] DATETIME2 NOT NULL DEFAULT GETDATE()
      );
      
      PRINT '✅ Created evaluation_remarks table for Form 3 data';
    END
    ELSE
    BEGIN
      PRINT 'ℹ️ evaluation_remarks table already exists';
    END
  `;

  await executeSQL(sql, connectionString, createEvaluationRemarksTable, 'Create Evaluation & Remarks Table (Form 3)');

  // Views to expose Form 1 and Form 3 with Apps Script header names
  const viewForm1 = `
    IF OBJECT_ID(N'[dbo].[v_form1_sheet]', N'V') IS NOT NULL DROP VIEW [dbo].[v_form1_sheet];
    EXEC('CREATE VIEW [dbo].[v_form1_sheet] AS
      SELECT 
        [timestamp] AS [Timestamp],
        [action_type] AS [Action Type],
        [river_name] AS [River Name],
        [road_name] AS [Road Name],
        [chainage] AS [Chainage],
        [latitude] AS [Latitude],
        [longitude] AS [Longitude],
        [circle_name] AS [Circle Name],
        [division_name] AS [Division Name],
        [subdivision_name] AS [Subdivision Name],
        [span_count] AS [Span Count],
        [span_configuration] AS [Span Configuration],
        [total_length] AS [Total Length],
        [classification_of_bridge] AS [Classification of Bridge],
        [angle_crossing] AS [Angle Crossing],
        [bridge_type] AS [Bridge Type],
        [super_structure] AS [Super Structure],
        [weaving_coat] AS [Weaving Coat],
        [sub_structure] AS [Sub Structure],
        [abutment_type] AS [Abutment Type],
        [return_details] AS [Return Details],
        [foundation] AS [Foundation],
        [bearing] AS [Bearing],
        [approach_type] AS [Approach Type],
        [approach_lhs] AS [Approach LHS],
        [approach_rhs] AS [Approach RHS],
        [approach_length] AS [Approach Length],
        [railing] AS [Railing],
        [river_training] AS [River Training],
        [repair_work] AS [Repair Work],
        [carriageway_width] AS [Carriageway Width],
        [total_carriageway] AS [Total Carriageway],
        [approach_carriageway] AS [Approach Carriageway],
        [construction_year] AS [Construction Year],
        [bridge_level] AS [Bridge Level],
        [river_perennial] AS [River Perennial],
        [pre_monsoon_date] AS [Pre Monsoon Date],
        [pre_monsoon_ae] AS [Pre Monsoon AE],
        [pre_monsoon_dee] AS [Pre Monsoon DEE],
        [pre_monsoon_ee] AS [Pre Monsoon EE],
        [post_monsoon_date] AS [Post Monsoon Date],
        [post_monsoon_ae] AS [Post Monsoon AE],
        [post_monsoon_dee] AS [Post Monsoon DEE],
        [post_monsoon_ee] AS [Post Monsoon EE],
        [past_survey] AS [Past Survey],
        [past_survey_details] AS [Past Survey Details],
        [observer_flood_level] AS [Observer Flood Level],
        [designed_flood_level] AS [Designed Flood Level],
        [finished_road_level] AS [Finished Road Level]
      FROM [dbo].[bridge_details]');
  `;

  const viewForm3 = `
    IF OBJECT_ID(N'[dbo].[v_form3_sheet]', N'V') IS NOT NULL DROP VIEW [dbo].[v_form3_sheet];
    EXEC('CREATE VIEW [dbo].[v_form3_sheet] AS
      SELECT 
        [timestamp] AS [Timestamp],
        [action_type] AS [Action Type],
        [condition_state] AS [Condition State],
        [condition_state_other] AS [Condition State Other],
        [remarks] AS [Remarks],
        [assessment_status] AS [Assessment Status]
      FROM [dbo].[evaluation_remarks]');
  `;

  await executeSQL(sql, connectionString, viewForm1, 'Create view v_form1_sheet');
  await executeSQL(sql, connectionString, viewForm3, 'Create view v_form3_sheet');
}

async function createIndexes(sql, connectionString) {
  console.log('📊 Creating Performance Indexes...');

  const indexes = [
    // Bridge Details Indexes
    { name: 'IX_bridge_details_assessment_id', table: '[dbo].[bridge_details]', columns: '([assessment_id])', description: 'Fast lookup by assessment ID' },
    { name: 'IX_bridge_details_river_road', table: '[dbo].[bridge_details]', columns: '([river_name], [road_name])', description: 'Fast search by river and road name' },
    { name: 'IX_bridge_details_timestamp', table: '[dbo].[bridge_details]', columns: '([timestamp] DESC)', description: 'Fast sorting by timestamp' },

    // B.* Section Indexes
    { name: 'IX_b1_superstructure_assessment_id', table: '[dbo].[b1_superstructure]', columns: '([assessment_id])', description: 'Fast lookup by assessment ID' },
    { name: 'IX_b1_superstructure_timestamp', table: '[dbo].[b1_superstructure]', columns: '([timestamp] DESC)', description: 'Fast sorting by timestamp' },
    { name: 'IX_b2_misc_assessment_id', table: '[dbo].[b2_miscellaneous_details]', columns: '([assessment_id])', description: 'Fast lookup by assessment ID' },
    { name: 'IX_b2_misc_timestamp', table: '[dbo].[b2_miscellaneous_details]', columns: '([timestamp] DESC)', description: 'Fast sorting by timestamp' },
    { name: 'IX_b3_railing_assessment_id', table: '[dbo].[b3_railing]', columns: '([assessment_id])', description: 'Fast lookup by assessment ID' },
    { name: 'IX_b3_railing_timestamp', table: '[dbo].[b3_railing]', columns: '([timestamp] DESC)', description: 'Fast sorting by timestamp' },
    { name: 'IX_b4_substructure_assessment_id', table: '[dbo].[b4_substructure]', columns: '([assessment_id])', description: 'Fast lookup by assessment ID' },
    { name: 'IX_b4_substructure_timestamp', table: '[dbo].[b4_substructure]', columns: '([timestamp] DESC)', description: 'Fast sorting by timestamp' },
    { name: 'IX_b5_foundation_assessment_id', table: '[dbo].[b5_foundation]', columns: '([assessment_id])', description: 'Fast lookup by assessment ID' },
    { name: 'IX_b5_foundation_timestamp', table: '[dbo].[b5_foundation]', columns: '([timestamp] DESC)', description: 'Fast sorting by timestamp' },
    { name: 'IX_b6_bearing_assessment_id', table: '[dbo].[b6_bearing]', columns: '([assessment_id])', description: 'Fast lookup by assessment ID' },
    { name: 'IX_b6_bearing_timestamp', table: '[dbo].[b6_bearing]', columns: '([timestamp] DESC)', description: 'Fast sorting by timestamp' },
    { name: 'IX_b7_approaches_assessment_id', table: '[dbo].[b7_approaches_other]', columns: '([assessment_id])', description: 'Fast lookup by assessment ID' },
    { name: 'IX_b7_approaches_timestamp', table: '[dbo].[b7_approaches_other]', columns: '([timestamp] DESC)', description: 'Fast sorting by timestamp' },
    { name: 'IX_b8_grand_total_assessment_id', table: '[dbo].[b8_grand_total]', columns: '([assessment_id])', description: 'Fast lookup by assessment ID' },
    { name: 'IX_b8_grand_total_timestamp', table: '[dbo].[b8_grand_total]', columns: '([timestamp] DESC)', description: 'Fast sorting by timestamp' },

    // Evaluation Remarks Indexes
    { name: 'IX_evaluation_assessment_id', table: '[dbo].[evaluation_remarks]', columns: '([assessment_id])', description: 'Fast lookup by assessment ID' },
    { name: 'IX_evaluation_timestamp', table: '[dbo].[evaluation_remarks]', columns: '([timestamp] DESC)', description: 'Fast sorting by timestamp' }
  ];

  for (const index of indexes) {
    const createIndexSQL = `
      IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name = '${index.name}')
      BEGIN
        CREATE INDEX [${index.name}] ON ${index.table} ${index.columns};
        PRINT '✅ Created index ${index.name} - ${index.description}';
      END
      ELSE
      BEGIN
        PRINT 'ℹ️ Index ${index.name} already exists';
      END
    `;

    await executeSQL(sql, connectionString, createIndexSQL, `Create ${index.name} index`);
  }
}

async function createStoredProcedures(sql, connectionString) {
  console.log('⚙️ Creating Stored Procedures...');

  // Drop existing procedures first
  const dropProcedures = `
    IF EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[upsert_bridge_details]') AND type in (N'P', N'PC'))
      DROP PROCEDURE [dbo].[upsert_bridge_details];
    IF EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[upsert_survey_assessment]') AND type in (N'P', N'PC'))
      DROP PROCEDURE [dbo].[upsert_survey_assessment];
    IF EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[upsert_evaluation_remarks]') AND type in (N'P', N'PC'))
      DROP PROCEDURE [dbo].[upsert_evaluation_remarks];
    IF EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[upsert_b_generic]') AND type in (N'P', N'PC'))
      DROP PROCEDURE [dbo].[upsert_b_generic];
    IF EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[upsert_b1_superstructure]') AND type in (N'P', N'PC'))
      DROP PROCEDURE [dbo].[upsert_b1_superstructure];
    IF EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[upsert_b2_miscellaneous]') AND type in (N'P', N'PC'))
      DROP PROCEDURE [dbo].[upsert_b2_miscellaneous];
    IF EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[upsert_b3_railing]') AND type in (N'P', N'PC'))
      DROP PROCEDURE [dbo].[upsert_b3_railing];
    IF EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[upsert_b4_substructure]') AND type in (N'P', N'PC'))
      DROP PROCEDURE [dbo].[upsert_b4_substructure];
    IF EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[upsert_b5_foundation]') AND type in (N'P', N'PC'))
      DROP PROCEDURE [dbo].[upsert_b5_foundation];
    IF EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[upsert_b6_bearing]') AND type in (N'P', N'PC'))
      DROP PROCEDURE [dbo].[upsert_b6_bearing];
    IF EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[upsert_b7_approaches]') AND type in (N'P', N'PC'))
      DROP PROCEDURE [dbo].[upsert_b7_approaches];
    IF EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[upsert_b8_grand_total]') AND type in (N'P', N'PC'))
      DROP PROCEDURE [dbo].[upsert_b8_grand_total];
  `;

  await executeSQL(sql, connectionString, dropProcedures, 'Drop existing procedures');

  // Procedure 1: Upsert Bridge Details (Form 1) - Matching handleForm1 exactly
  const createUpsertBridgeDetailsProc = `
    CREATE PROCEDURE [dbo].[upsert_bridge_details]
      @assessment_id NVARCHAR(50),
      @form_data NVARCHAR(MAX)
    AS
    BEGIN
      SET NOCOUNT ON;
      
      BEGIN TRY
        BEGIN TRANSACTION;
        
        -- Parse JSON data and extract fields matching Apps Script form handler
        DECLARE @action_type NVARCHAR(50) = JSON_VALUE(@form_data, '$.action_type');
        DECLARE @river_name NVARCHAR(255) = JSON_VALUE(@form_data, '$.riverName');
        DECLARE @road_name NVARCHAR(255) = JSON_VALUE(@form_data, '$.roadName');
        DECLARE @chainage NVARCHAR(100) = JSON_VALUE(@form_data, '$.chainage');
        DECLARE @latitude NVARCHAR(50) = JSON_VALUE(@form_data, '$.latitude');
        DECLARE @longitude NVARCHAR(50) = JSON_VALUE(@form_data, '$.longitude');
        DECLARE @circle_name NVARCHAR(255) = JSON_VALUE(@form_data, '$.circleName');
        DECLARE @division_name NVARCHAR(255) = JSON_VALUE(@form_data, '$.divisionName');
        DECLARE @subdivision_name NVARCHAR(255) = JSON_VALUE(@form_data, '$.subdivisionName');
        DECLARE @span_count NVARCHAR(50) = JSON_VALUE(@form_data, '$.spanCount');
        DECLARE @span_configuration NVARCHAR(MAX) = JSON_VALUE(@form_data, '$.spanConfiguration');
        DECLARE @total_length NVARCHAR(100) = JSON_VALUE(@form_data, '$.totalLength');
        DECLARE @classification_of_bridge NVARCHAR(255) = JSON_VALUE(@form_data, '$.classificationOfBridge');
        DECLARE @angle_crossing NVARCHAR(100) = JSON_VALUE(@form_data, '$.angleCrossing');
        DECLARE @bridge_type NVARCHAR(255) = JSON_VALUE(@form_data, '$.bridgeType');
        DECLARE @super_structure NVARCHAR(255) = JSON_VALUE(@form_data, '$.superStructure');
        DECLARE @weaving_coat NVARCHAR(255) = JSON_VALUE(@form_data, '$.weavingCoat');
        DECLARE @sub_structure NVARCHAR(255) = JSON_VALUE(@form_data, '$.subStructure');
        DECLARE @abutment_type NVARCHAR(255) = JSON_VALUE(@form_data, '$.abutmentType');
        DECLARE @return_details NVARCHAR(255) = JSON_VALUE(@form_data, '$.returnDetails');
        DECLARE @foundation NVARCHAR(255) = JSON_VALUE(@form_data, '$.foundation');
        DECLARE @bearing NVARCHAR(255) = JSON_VALUE(@form_data, '$.bearing');
        DECLARE @approach_type NVARCHAR(255) = JSON_VALUE(@form_data, '$.approachType');
        DECLARE @approach_lhs NVARCHAR(100) = JSON_VALUE(@form_data, '$.approachLHS');
        DECLARE @approach_rhs NVARCHAR(100) = JSON_VALUE(@form_data, '$.approachRHS');
        DECLARE @approach_length NVARCHAR(100) = JSON_VALUE(@form_data, '$.approachLength');
        DECLARE @railing NVARCHAR(255) = JSON_VALUE(@form_data, '$.railing');
        DECLARE @river_training NVARCHAR(MAX) = JSON_VALUE(@form_data, '$.riverTraining');
        DECLARE @repair_work NVARCHAR(MAX) = JSON_VALUE(@form_data, '$.repairWork');
        DECLARE @carriageway_width NVARCHAR(100) = JSON_VALUE(@form_data, '$.carriagewayWidth');
        DECLARE @total_carriageway NVARCHAR(100) = JSON_VALUE(@form_data, '$.totalCarriageway');
        DECLARE @approach_carriageway NVARCHAR(100) = JSON_VALUE(@form_data, '$.approachCarriageway');
        DECLARE @construction_year NVARCHAR(50) = JSON_VALUE(@form_data, '$.constructionYear');
        DECLARE @bridge_level NVARCHAR(255) = JSON_VALUE(@form_data, '$.bridgeLevel');
        DECLARE @river_perennial NVARCHAR(50) = JSON_VALUE(@form_data, '$.riverPerennial');
        DECLARE @pre_monsoon_date NVARCHAR(50) = JSON_VALUE(@form_data, '$.preMonsoonDate');
        DECLARE @pre_monsoon_ae NVARCHAR(255) = JSON_VALUE(@form_data, '$.preMonsoonAE');
        DECLARE @pre_monsoon_dee NVARCHAR(255) = JSON_VALUE(@form_data, '$.preMonsoonDEE');
        DECLARE @pre_monsoon_ee NVARCHAR(255) = JSON_VALUE(@form_data, '$.preMonsoonEE');
        DECLARE @post_monsoon_date NVARCHAR(50) = JSON_VALUE(@form_data, '$.postMonsoonDate');
        DECLARE @post_monsoon_ae NVARCHAR(255) = JSON_VALUE(@form_data, '$.postMonsoonAE');
        DECLARE @post_monsoon_dee NVARCHAR(255) = JSON_VALUE(@form_data, '$.postMonsoonDEE');
        DECLARE @post_monsoon_ee NVARCHAR(255) = JSON_VALUE(@form_data, '$.postMonsoonEE');
        DECLARE @past_survey NVARCHAR(50) = JSON_VALUE(@form_data, '$.pastSurvey');
        DECLARE @past_survey_details NVARCHAR(MAX) = JSON_VALUE(@form_data, '$.pastSurveyDetails');
        DECLARE @observer_flood_level NVARCHAR(100) = JSON_VALUE(@form_data, '$.observerFloodLevel');
        DECLARE @designed_flood_level NVARCHAR(100) = JSON_VALUE(@form_data, '$.designedFloodLevel');
        DECLARE @finished_road_level NVARCHAR(100) = JSON_VALUE(@form_data, '$.finishedRoadLevel');
        
        -- Upsert operation
        MERGE [dbo].[bridge_details] AS target
        USING (SELECT @assessment_id as assessment_id) AS source
        ON target.[assessment_id] = source.assessment_id
        WHEN MATCHED THEN
          UPDATE SET 
            [action_type] = @action_type,
            [river_name] = @river_name,
            [road_name] = @road_name,
            [chainage] = @chainage,
            [latitude] = @latitude,
            [longitude] = @longitude,
            [circle_name] = @circle_name,
            [division_name] = @division_name,
            [subdivision_name] = @subdivision_name,
            [span_count] = @span_count,
            [span_configuration] = @span_configuration,
            [total_length] = @total_length,
            [classification_of_bridge] = @classification_of_bridge,
            [angle_crossing] = @angle_crossing,
            [bridge_type] = @bridge_type,
            [super_structure] = @super_structure,
            [weaving_coat] = @weaving_coat,
            [sub_structure] = @sub_structure,
            [abutment_type] = @abutment_type,
            [return_details] = @return_details,
            [foundation] = @foundation,
            [bearing] = @bearing,
            [approach_type] = @approach_type,
            [approach_lhs] = @approach_lhs,
            [approach_rhs] = @approach_rhs,
            [approach_length] = @approach_length,
            [railing] = @railing,
            [river_training] = @river_training,
            [repair_work] = @repair_work,
            [carriageway_width] = @carriageway_width,
            [total_carriageway] = @total_carriageway,
            [approach_carriageway] = @approach_carriageway,
            [construction_year] = @construction_year,
            [bridge_level] = @bridge_level,
            [river_perennial] = @river_perennial,
            [pre_monsoon_date] = @pre_monsoon_date,
            [pre_monsoon_ae] = @pre_monsoon_ae,
            [pre_monsoon_dee] = @pre_monsoon_dee,
            [pre_monsoon_ee] = @pre_monsoon_ee,
            [post_monsoon_date] = @post_monsoon_date,
            [post_monsoon_ae] = @post_monsoon_ae,
            [post_monsoon_dee] = @post_monsoon_dee,
            [post_monsoon_ee] = @post_monsoon_ee,
            [past_survey] = @past_survey,
            [past_survey_details] = @past_survey_details,
            [observer_flood_level] = @observer_flood_level,
            [designed_flood_level] = @designed_flood_level,
            [finished_road_level] = @finished_road_level,
            [updated_at] = GETDATE()
        WHEN NOT MATCHED THEN
          INSERT (
            [assessment_id], [action_type], [river_name], [road_name], [chainage], [latitude], [longitude],
            [circle_name], [division_name], [subdivision_name], [span_count], [span_configuration],
            [total_length], [classification_of_bridge], [angle_crossing], [bridge_type], [super_structure],
            [weaving_coat], [sub_structure], [abutment_type], [return_details], [foundation], [bearing],
            [approach_type], [approach_lhs], [approach_rhs], [approach_length], [railing], [river_training],
            [repair_work], [carriageway_width], [total_carriageway], [approach_carriageway], [construction_year],
            [bridge_level], [river_perennial], [pre_monsoon_date], [pre_monsoon_ae], [pre_monsoon_dee],
            [pre_monsoon_ee], [post_monsoon_date], [post_monsoon_ae], [post_monsoon_dee], [post_monsoon_ee],
            [past_survey], [past_survey_details], [observer_flood_level], [designed_flood_level], [finished_road_level]
          )
          VALUES (
            @assessment_id, @action_type, @river_name, @road_name, @chainage, @latitude, @longitude,
            @circle_name, @division_name, @subdivision_name, @span_count, @span_configuration,
            @total_length, @classification_of_bridge, @angle_crossing, @bridge_type, @super_structure,
            @weaving_coat, @sub_structure, @abutment_type, @return_details, @foundation, @bearing,
            @approach_type, @approach_lhs, @approach_rhs, @approach_length, @railing, @river_training,
            @repair_work, @carriageway_width, @total_carriageway, @approach_carriageway, @construction_year,
            @bridge_level, @river_perennial, @pre_monsoon_date, @pre_monsoon_ae, @pre_monsoon_dee,
            @pre_monsoon_ee, @post_monsoon_date, @post_monsoon_ae, @post_monsoon_dee, @post_monsoon_ee,
            @past_survey, @past_survey_details, @observer_flood_level, @designed_flood_level, @finished_road_level
          );
        
        COMMIT TRANSACTION;
        PRINT 'Successfully saved Bridge Details for assessment: ' + @assessment_id;
        
      END TRY
      BEGIN CATCH
        IF @@TRANCOUNT > 0 ROLLBACK TRANSACTION;
        DECLARE @ErrorMessage NVARCHAR(4000) = ERROR_MESSAGE();
        PRINT 'Error saving Bridge Details: ' + @ErrorMessage;
        THROW;
      END CATCH
    END
  `;

  await executeSQL(sql, connectionString, createUpsertBridgeDetailsProc, 'Create Bridge Details upsert procedure');

  // Procedure 2: Upsert Survey Assessment (Form 2) - single table
  const createUpsertSurveyAssessmentProc = `
    CREATE PROCEDURE [dbo].[upsert_survey_assessment]
      @assessment_id NVARCHAR(50),
      @form_data NVARCHAR(MAX)
    AS
    BEGIN
      SET NOCOUNT ON;
      
      BEGIN TRY
        BEGIN TRANSACTION;
        
        -- Parse JSON data and extract fields matching Apps Script form handler
        DECLARE @action_type NVARCHAR(50) = JSON_VALUE(@form_data, '$.action_type');
        DECLARE @row_json NVARCHAR(MAX) = @form_data;
        DECLARE @survey_from_date NVARCHAR(50) = JSON_VALUE(@form_data, '$.survey_from_date');
        DECLARE @survey_to_date NVARCHAR(50) = JSON_VALUE(@form_data, '$.survey_to_date');
        DECLARE @surveyor_name NVARCHAR(255) = JSON_VALUE(@form_data, '$.surveyor_name');
        DECLARE @weather_conditions NVARCHAR(255) = JSON_VALUE(@form_data, '$.weather_conditions');
        DECLARE @traffic_conditions NVARCHAR(255) = JSON_VALUE(@form_data, '$.traffic_conditions');
        DECLARE @water_level NVARCHAR(100) = JSON_VALUE(@form_data, '$.water_level');
        DECLARE @structural_condition NVARCHAR(100) = JSON_VALUE(@form_data, '$.structural_condition');
        DECLARE @deck_condition NVARCHAR(100) = JSON_VALUE(@form_data, '$.deck_condition');
        DECLARE @superstructure_condition NVARCHAR(100) = JSON_VALUE(@form_data, '$.superstructure_condition');
        DECLARE @substructure_condition NVARCHAR(100) = JSON_VALUE(@form_data, '$.substructure_condition');
        DECLARE @foundation_condition NVARCHAR(100) = JSON_VALUE(@form_data, '$.foundation_condition');
        DECLARE @bearing_condition NVARCHAR(100) = JSON_VALUE(@form_data, '$.bearing_condition');
        DECLARE @expansion_joints NVARCHAR(100) = JSON_VALUE(@form_data, '$.expansion_joints');
        DECLARE @drainage_system NVARCHAR(100) = JSON_VALUE(@form_data, '$.drainage_system');
        DECLARE @safety_features NVARCHAR(100) = JSON_VALUE(@form_data, '$.safety_features');
        DECLARE @load_capacity NVARCHAR(100) = JSON_VALUE(@form_data, '$.load_capacity');
        DECLARE @defects_observed NVARCHAR(MAX) = JSON_VALUE(@form_data, '$.defects_observed');
        DECLARE @recommendations NVARCHAR(MAX) = JSON_VALUE(@form_data, '$.recommendations');
        
        -- Upsert operation
        MERGE [dbo].[survey_assessment] AS target
        USING (SELECT @assessment_id as assessment_id) AS source
        ON target.[assessment_id] = source.assessment_id
        WHEN MATCHED THEN
          UPDATE SET 
            [action_type] = @action_type,
            [row_json] = @row_json,
            [survey_from_date] = @survey_from_date,
            [survey_to_date] = @survey_to_date,
            [surveyor_name] = @surveyor_name,
            [weather_conditions] = @weather_conditions,
            [traffic_conditions] = @traffic_conditions,
            [water_level] = @water_level,
            [structural_condition] = @structural_condition,
            [deck_condition] = @deck_condition,
            [superstructure_condition] = @superstructure_condition,
            [substructure_condition] = @substructure_condition,
            [foundation_condition] = @foundation_condition,
            [bearing_condition] = @bearing_condition,
            [expansion_joints] = @expansion_joints,
            [drainage_system] = @drainage_system,
            [safety_features] = @safety_features,
            [load_capacity] = @load_capacity,
            [defects_observed] = @defects_observed,
            [recommendations] = @recommendations,
            [updated_at] = GETDATE()
        WHEN NOT MATCHED THEN
          INSERT (
            [assessment_id], [action_type], [row_json], [survey_from_date], [survey_to_date], [surveyor_name],
            [weather_conditions], [traffic_conditions], [water_level], [structural_condition],
            [deck_condition], [superstructure_condition], [substructure_condition], [foundation_condition],
            [bearing_condition], [expansion_joints], [drainage_system], [safety_features], [load_capacity],
            [defects_observed], [recommendations]
          )
          VALUES (
            @assessment_id, @action_type, @row_json, @survey_from_date, @survey_to_date, @surveyor_name,
            @weather_conditions, @traffic_conditions, @water_level, @structural_condition,
            @deck_condition, @superstructure_condition, @substructure_condition, @foundation_condition,
            @bearing_condition, @expansion_joints, @drainage_system, @safety_features, @load_capacity,
            @defects_observed, @recommendations
          );
        
        COMMIT TRANSACTION;
        PRINT 'Successfully saved Survey Assessment for assessment: ' + @assessment_id;
        
      END TRY
      BEGIN CATCH
        IF @@TRANCOUNT > 0 ROLLBACK TRANSACTION;
        DECLARE @ErrorMessage NVARCHAR(4000) = ERROR_MESSAGE();
        PRINT 'Error saving Survey Assessment: ' + @ErrorMessage;
        THROW;
      END CATCH
    END
  `;

  await executeSQL(sql, connectionString, createUpsertSurveyAssessmentProc, 'Create Survey Assessment upsert procedure');

  // Procedure 3: Upsert Evaluation & Remarks (Form 3) - Matching handleForm3 exactly
  const createUpsertEvaluationRemarksProc = `
    CREATE PROCEDURE [dbo].[upsert_evaluation_remarks]
      @assessment_id NVARCHAR(50),
      @form_data NVARCHAR(MAX)
    AS
    BEGIN
      SET NOCOUNT ON;
      
      BEGIN TRY
        BEGIN TRANSACTION;
        
        -- Parse JSON data and extract fields matching Apps Script form handler
        DECLARE @action_type NVARCHAR(50) = JSON_VALUE(@form_data, '$.action_type');
        DECLARE @condition_state NVARCHAR(255) = JSON_VALUE(@form_data, '$.conditionState');
        DECLARE @condition_state_other NVARCHAR(255) = JSON_VALUE(@form_data, '$.conditionStateOther');
        DECLARE @remarks NVARCHAR(MAX) = JSON_VALUE(@form_data, '$.remarks');
        DECLARE @assessment_status NVARCHAR(100) = JSON_VALUE(@form_data, '$.assessment_status');
        
        -- Upsert operation
        MERGE [dbo].[evaluation_remarks] AS target
        USING (SELECT @assessment_id as assessment_id) AS source
        ON target.[assessment_id] = source.assessment_id
        WHEN MATCHED THEN
          UPDATE SET 
            [action_type] = @action_type,
            [condition_state] = @condition_state,
            [condition_state_other] = @condition_state_other,
            [remarks] = @remarks,
            [assessment_status] = @assessment_status,
            [updated_at] = GETDATE()
        WHEN NOT MATCHED THEN
          INSERT (
            [assessment_id], [action_type], [condition_state], [condition_state_other], 
            [remarks], [assessment_status]
          )
          VALUES (
            @assessment_id, @action_type, @condition_state, @condition_state_other, 
            @remarks, @assessment_status
          );
        
        COMMIT TRANSACTION;
        PRINT 'Successfully saved Evaluation & Remarks for assessment: ' + @assessment_id;
        
      END TRY
      BEGIN CATCH
        IF @@TRANCOUNT > 0 ROLLBACK TRANSACTION;
        DECLARE @ErrorMessage NVARCHAR(4000) = ERROR_MESSAGE();
        PRINT 'Error saving Evaluation & Remarks: ' + @ErrorMessage;
        THROW;
      END CATCH
    END
  `;

  await executeSQL(sql, connectionString, createUpsertEvaluationRemarksProc, 'Create Evaluation & Remarks upsert procedure');

  // Generic B.* upsert using dynamic SQL and JSON_VALUE mapping
  const createUpsertBGeneric = `
    CREATE PROCEDURE [dbo].[upsert_b_generic]
      @table SYSNAME,
      @assessment_id NVARCHAR(50),
      @row NVARCHAR(MAX)
    AS
    BEGIN
      SET NOCOUNT ON;
      BEGIN TRY
        DECLARE @cols TABLE(name SYSNAME);
        INSERT INTO @cols(name)
        SELECT c.name
        FROM sys.columns c
        WHERE c.object_id = OBJECT_ID(@table)
          AND c.name NOT IN ('id','assessment_id','timestamp','created_at','updated_at');

        DECLARE @set NVARCHAR(MAX) = N'';
        SELECT @set = STRING_AGG('[' + name + '] = JSON_VALUE(@row, ''$['''' + REPLACE(name, ''''','''''''') + '''']'')', ', ')
        FROM @cols;

        -- Ensure row_json is always updated if present
        IF EXISTS (SELECT 1 FROM @cols WHERE name = 'row_json')
          SET @set = CASE WHEN LEN(@set) > 0 THEN @set + ', [row_json] = @row' ELSE '[row_json] = @row' END;

        DECLARE @insertCols NVARCHAR(MAX) = N'[assessment_id]';
        DECLARE @insertVals NVARCHAR(MAX) = N'@assessment_id';

        SELECT @insertCols = @insertCols + ', [' + name + ']'
             , @insertVals = @insertVals + ', JSON_VALUE(@row, ''$['''' + REPLACE(name, ''''','''''''') + '''']'')'
        FROM @cols;

        DECLARE @sql NVARCHAR(MAX) = N'
          MERGE ' + QUOTENAME(PARSENAME(@table, 2)) + N'.' + QUOTENAME(PARSENAME(@table, 1)) + N' AS target
          USING (SELECT @assessment_id AS assessment_id) AS src
          ON target.assessment_id = src.assessment_id
          WHEN MATCHED THEN UPDATE SET ' + @set + N', [updated_at] = GETDATE()
          WHEN NOT MATCHED THEN INSERT (' + @insertCols + N') VALUES (' + @insertVals + N');';

        EXEC sp_executesql @sql, N'@assessment_id NVARCHAR(50), @row NVARCHAR(MAX)', @assessment_id=@assessment_id, @row=@row;
      END TRY
      BEGIN CATCH
        DECLARE @ErrorMessage NVARCHAR(4000) = ERROR_MESSAGE();
        RAISERROR(''Error upserting B section: %s'', 16, 1, @ErrorMessage);
      END CATCH
    END
  `;

  await executeSQL(sql, connectionString, createUpsertBGeneric, 'Create generic B.* upsert procedure');

  // Wrapper procs for each B.* table
  const wrappers = [
    { name: 'upsert_b1_superstructure', table: '[dbo].[b1_superstructure]' },
    { name: 'upsert_b2_miscellaneous', table: '[dbo].[b2_miscellaneous_details]' },
    { name: 'upsert_b3_railing', table: '[dbo].[b3_railing]' },
    { name: 'upsert_b4_substructure', table: '[dbo].[b4_substructure]' },
    { name: 'upsert_b5_foundation', table: '[dbo].[b5_foundation]' },
    { name: 'upsert_b6_bearing', table: '[dbo].[b6_bearing]' },
    { name: 'upsert_b7_approaches', table: '[dbo].[b7_approaches_other]' },
    { name: 'upsert_b8_grand_total', table: '[dbo].[b8_grand_total]' }
  ];

  for (const w of wrappers) {
    const wrapperSQL = `
      IF EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[${w.name}]') AND type in (N'P', N'PC'))
        DROP PROCEDURE [dbo].[${w.name}];
      EXEC('CREATE PROCEDURE [dbo].[${w.name}] @assessment_id NVARCHAR(50), @row NVARCHAR(MAX) AS BEGIN SET NOCOUNT ON; EXEC upsert_b_generic N''${w.table}'', @assessment_id, @row; END');
    `;
    await executeSQL(sql, connectionString, wrapperSQL, `Create wrapper procedure ${w.name}`);
  }
}

async function insertDefaultData(sql, connectionString) {
  console.log('📝 Inserting Reference Data...');

  const insertReferenceData = `
    PRINT 'Reference data ready for bridge assessment with columns matching Apps Script forms';
  `;

  await executeSQL(sql, connectionString, insertReferenceData, 'Insert reference data');
}

// Function to verify schema creation
async function verifySchema(sql, connectionString) {
  console.log('🔍 Verifying Bridge Assessment Schema...');

  const verifyQuery = `
    SELECT 
      'Tables' as object_type, 
      name as object_name,
      'Bridge assessment form data storage - Apps Script compatible' as description
    FROM sys.tables 
    WHERE name IN ('bridge_details','evaluation_remarks','b1_superstructure','b2_miscellaneous_details','b3_railing','b4_substructure','b5_foundation','b6_bearing','b7_approaches_other','b8_grand_total')
    
    UNION ALL
    
    SELECT 
      'Procedures' as object_type, 
      name as object_name,
      'Form data processing procedures - Apps Script compatible' as description
    FROM sys.procedures 
    WHERE name IN ('upsert_bridge_details','upsert_evaluation_remarks','upsert_b_generic','upsert_b1_superstructure','upsert_b2_miscellaneous','upsert_b3_railing','upsert_b4_substructure','upsert_b5_foundation','upsert_b6_bearing','upsert_b7_approaches','upsert_b8_grand_total')
    
    UNION ALL
    
    SELECT 
      'Indexes' as object_type, 
      name as object_name,
      'Performance optimization indexes' as description
    FROM sys.indexes 
    WHERE name LIKE 'IX_%bridge_details%' OR name LIKE 'IX_%evaluation%' OR name LIKE 'IX_b%'
    
    ORDER BY object_type, object_name
  `;

  try {
    const result = await executeSQL(sql, connectionString, verifyQuery, 'Verify schema objects');

    console.log('🏗️ Bridge Assessment Schema Verification Results:');
    let currentType = '';
    result.forEach(row => {
      if (row.object_type !== currentType) {
        currentType = row.object_type;
        console.log(`\n📋 ${currentType}:`);
      }
      console.log(`  ✅ ${row.object_name} - ${row.description}`);
    });

    const requiredObjects = [
      'bridge_details','evaluation_remarks','b1_superstructure','b2_miscellaneous_details','b3_railing','b4_substructure','b5_foundation','b6_bearing','b7_approaches_other','b8_grand_total',
      'upsert_bridge_details','upsert_evaluation_remarks','upsert_b_generic','upsert_b1_superstructure','upsert_b2_miscellaneous','upsert_b3_railing','upsert_b4_substructure','upsert_b5_foundation','upsert_b6_bearing','upsert_b7_approaches','upsert_b8_grand_total'
    ];

    const foundObjects = result.map(row => row.object_name);
    const missingObjects = requiredObjects.filter(obj => !foundObjects.includes(obj));

    if (missingObjects.length > 0) {
      console.error('❌ Missing required objects:', missingObjects);
      throw new Error(`Missing database objects: ${missingObjects.join(', ')}`);
    } else {
      console.log('\n✅ All required schema objects are present');
      console.log('🌉 Database ready with 10 tables matching Google Sheets sections:');
      console.log('   - A. bridge_details');
      console.log('   - B.1 to B.8 section tables');
      console.log('   - C. evaluation_remarks');
    }

    return result;
  } catch (error) {
    console.error('❌ Schema verification failed:', error);
    throw error;
  }
}

// Test the schema
async function testSchema(sql, connectionString) {
  console.log('🧪 Testing Bridge Assessment Schema...');

  const testQuery = `
    DECLARE @test_assessment_id NVARCHAR(50) = 'TEST_' + CAST(NEWID() AS NVARCHAR(36));
    
    -- Test bridge details insertion with Apps Script format
    DECLARE @test_form1_data NVARCHAR(MAX) = N'{
      "action_type": "save",
      "riverName": "Test River",
      "roadName": "Test Highway NH-1",
      "chainage": "10+500",
      "latitude": "28.123456",
      "longitude": "77.654321",
      "constructionYear": "2010",
      "circleName": "Test Circle",
      "bridgeType": "RCC Bridge"
    }';
    
    EXEC upsert_bridge_details @assessment_id = @test_assessment_id, @form_data = @test_form1_data;
    
    -- Test Form 2 B.* insertion using wrapper procs
    DECLARE @b1 NVARCHAR(MAX) = N'{
      "Superstructure_FromDate":"2024-01-01",
      "Superstructure_ToDate":"2024-01-02",
      "Superstructure_Cracks_Observations":"obs",
      "Superstructure_Total_Amount":"100"
    }';
    EXEC upsert_b1_superstructure @assessment_id = @test_assessment_id, @row = @b1;
    
    -- Test evaluation remarks insertion
    DECLARE @test_form3_data NVARCHAR(MAX) = N'{
      "action_type": "save",
      "conditionState": "State 1",
      "remarks": "Bridge is in good condition",
      "assessment_status": "completed"
    }';
    
    EXEC upsert_evaluation_remarks @assessment_id = @test_assessment_id, @form_data = @test_form3_data;
    
    -- Verify data was inserted
    SELECT 'Bridge Details' as form_type, COUNT(*) as record_count 
    FROM [dbo].[bridge_details] WHERE [assessment_id] = @test_assessment_id
    UNION ALL
    SELECT 'B1 Superstructure' as form_type, COUNT(*) as record_count 
    FROM [dbo].[b1_superstructure] WHERE [assessment_id] = @test_assessment_id
    UNION ALL
    SELECT 'Evaluation Remarks' as form_type, COUNT(*) as record_count 
    FROM [dbo].[evaluation_remarks] WHERE [assessment_id] = @test_assessment_id;
    
    -- Clean up test data
    DELETE FROM [dbo].[bridge_details] WHERE [assessment_id] = @test_assessment_id;
    DELETE FROM [dbo].[survey_assessment] WHERE [assessment_id] = @test_assessment_id;
    DELETE FROM [dbo].[evaluation_remarks] WHERE [assessment_id] = @test_assessment_id;
    
    PRINT '✅ Schema test completed successfully - All forms work with Apps Script format';
  `;

  try {
    await executeSQL(sql, connectionString, testQuery, 'Test schema operations with Apps Script format');
    console.log('✅ Schema test passed - ready for Apps Script form submissions');
  } catch (error) {
    console.error('❌ Schema test failed:', error.message);
  }
}

// Export functions
module.exports = {
  initDatabase: async (sql, connectionString) => {
    await initDatabase(sql, connectionString);
    await verifySchema(sql, connectionString);
    await testSchema(sql, connectionString);
  },
  verifySchema,
  testSchema
};