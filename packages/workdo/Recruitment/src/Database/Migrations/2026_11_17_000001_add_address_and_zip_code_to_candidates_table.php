<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        if (Schema::hasTable('candidates')) {
            Schema::table('candidates', function (Blueprint $table) {
                if (!Schema::hasColumn('candidates', 'address')) {
                    $table->string('address')->nullable()->after('dob');
                }
                if (!Schema::hasColumn('candidates', 'zip_code')) {
                    $table->string('zip_code', 20)->nullable()->after('city');
                }
            });
        }

        if (Schema::hasTable('job_postings') && Schema::hasColumn('job_postings', 'applicant')) {
            DB::table('job_postings')
                ->where('applicant', 'like', '%country%')
                ->update([
                    'applicant' => DB::raw(
                        "REPLACE(applicant, 'country', 'address')"
                    )
                ]);
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        if (Schema::hasTable('candidates')) {
            Schema::table('candidates', function (Blueprint $table) {
                if (Schema::hasColumn('candidates', 'address')) {
                    $table->dropColumn('address');
                }
                if (Schema::hasColumn('candidates', 'zip_code')) {
                    $table->dropColumn('zip_code');
                }
            });
        }

        if (Schema::hasTable('job_postings') && Schema::hasColumn('job_postings', 'applicant')) {
            DB::table('job_postings')
                ->where('applicant', 'like', '%address%')
                ->update([
                    'applicant' => DB::raw(
                        "REPLACE(applicant, 'address', 'country')"
                    )
                ]);
        }
    }
};
