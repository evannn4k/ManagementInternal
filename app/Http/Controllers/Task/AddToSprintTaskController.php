<?php

namespace App\Http\Controllers\Task;

use App\Http\Controllers\Controller;
use App\Http\Requests\Task\AddToSprintTaskRequest;
use App\Models\Task;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;

class AddToSprintTaskController extends Controller
{
    /**
     * Handle the incoming request.
     */

    public function __invoke(AddToSprintTaskRequest $request, Task $task)
    {
        $credentials = $request->validated();

        try {
            DB::transaction(function () use ($request, $credentials, $task) {
                $task->sprint_id = $credentials["sprint_id"];

                $task->save();
            });

            return redirect()
                ->back()
                ->with("success", "Berhasil mengganti sprint tugas");
        } catch (\Exception $e) {
            Log::error("Error : " . $e->getMessage());

            return redirect()
                ->back()
                ->with(
                    "error",
                    "Terjadi kesalahan sistem. Silahkan coba lagi.",
                );
        }
    }
}
