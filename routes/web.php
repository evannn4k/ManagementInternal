<?php

use App\Http\Controllers\Activity\ViewActivityController;
use App\Http\Controllers\Comment\CreateCommentController;
use App\Http\Controllers\DashboardController;

use App\Http\Controllers\Telegram\ConnectTelegramController;

use App\Http\Controllers\TestingController;

use App\Http\Controllers\Project\ArchiveProjectController;
use App\Http\Controllers\Project\CreateProjectController;
use App\Http\Controllers\Project\DeleteProjectController;
use App\Http\Controllers\Project\DeleteStatusProjectController;
use App\Http\Controllers\Project\UpdateProjectController;
use App\Http\Controllers\Project\UpdateStatusProjectController;
use App\Http\Controllers\Project\UpdateTeamProjectController;
use App\Http\Controllers\Project\ViewProjectController;

use App\Http\Controllers\Role\CreateRoleController;
use App\Http\Controllers\Role\DeleteRoleController;
use App\Http\Controllers\Role\SyncRolePermissionController;
use App\Http\Controllers\Role\UpdateRoleController;
use App\Http\Controllers\Role\ViewRoleController;

use App\Http\Controllers\SubTask\CreateSubTaskController;
use App\Http\Controllers\SubTask\DeleteSubTaskController;
use App\Http\Controllers\SubTask\UpdateSubTaskController;

use App\Http\Controllers\Task\ChangeStatusTaskController;
use App\Http\Controllers\Task\CreateTaskController;
use App\Http\Controllers\Task\DeleteTaskController;
use App\Http\Controllers\Task\UpdateTaskController;
use App\Http\Controllers\Task\ViewTaskController;
use App\Http\Controllers\Task\AddToSprintTaskController;

use App\Http\Controllers\User\CreateUserController;
use App\Http\Controllers\User\DeleteUserController;
use App\Http\Controllers\User\UpdateUserController;
use App\Http\Controllers\User\ViewUserController;

use App\Http\Controllers\Document\CreateDocumentController;
use App\Http\Controllers\Document\DeleteDocumentController;
use App\Http\Controllers\Document\DownloadDocumentController;
use App\Http\Controllers\Document\ViewDocumentController;

use App\Http\Controllers\Project\Sprint\ChangeStatusSprintController;
use App\Http\Controllers\Project\Sprint\CreateSprintController;
use App\Http\Controllers\Project\Sprint\UpdateSprintController;
use Illuminate\Support\Facades\Route;

Route::inertia("/", "welcome")->name("home");

Route::middleware(["auth", "verified"])->group(function () {
    Route::get("/dashboard", DashboardController::class)
        ->name("dashboard")
        ->middleware(
            "permission:dashboard.view.personal|dashboard.view.project|dashboard.view.sistem",
        );
    Route::delete("/act-del/{activity}", [
        TestingController::class,
        "deleteActivity",
    ]);

    Route::post("/telegram/connect", ConnectTelegramController::class)
        ->name("telegram.connect")
        ->middleware("auth");

    Route::post("/comment", CreateCommentController::class)
        ->name("comment.create")
        ->middleware("can:comment.create");

    Route::prefix("/role")
        ->name("role.")
        ->middleware("can:role.manage")
        ->group(function () {
            Route::get("/", [ViewRoleController::class, "index"])->name(
                "index",
            );

            Route::post("/", CreateRoleController::class)->name("create");
            Route::put("/{role}", UpdateRoleController::class)->name("update");
            Route::delete("/{role}", DeleteRoleController::class)->name(
                "delete",
            );
            Route::put(
                "/sync/permission/{role}",
                SyncRolePermissionController::class,
            )->name("sync");
        });

    Route::prefix("/user")
        ->name("user.")
        ->group(function () {
            Route::get("/", [ViewUserController::class, "index"])
                ->name("index")
                ->middleware("can:user.view");
            Route::post("/", CreateUserController::class)
                ->name("create")
                ->middleware("can:user.create");

            Route::get("/{user}", [ViewUserController::class, "detail"])
                ->name("detail")
                ->middleware("can:user.view");
            Route::put("/{user}", UpdateUserController::class)
                ->name("update")
                ->middleware("can:user.edit");
            Route::delete("/{user}", DeleteUserController::class)
                ->name("delete")
                ->middleware("can:user.delete");
        });

    Route::prefix("/project")
        ->name("project.")
        ->group(function () {
            Route::post("/", CreateProjectController::class)
                ->name("create")
                ->middleware("can:project.create");

            Route::middleware(
                "permission:project.view.own|project.view.all",
            )->group(function () {
                Route::get("/", [ViewProjectController::class, "index"])->name(
                    "index",
                );
                Route::get("/{project}", [
                    ViewProjectController::class,
                    "detail",
                ])->name("detail");

                Route::get("/{project}/team", [
                    ViewProjectController::class,
                    "detailTeam",
                ])->name("detail.team");

                Route::get("/{project}/activity", [
                    ViewProjectController::class,
                    "detailActivity",
                ])
                    ->name("detail.activity")
                    ->middleware("can:activity.view");

                Route::get("/{project}/document", [
                    ViewProjectController::class,
                    "detailDocument",
                ])->name("detail.document");

                Route::get("/{project}/comment", [
                    ViewProjectController::class,
                    "detailComment",
                ])
                    ->name("detail.comment")
                    ->middleware("can:comment.view");

                Route::get("/{project}/trashed", [
                    ViewProjectController::class,
                    "detailTrashed",
                ])->name("detail.trashed");
            });

            Route::put("/{project}", UpdateProjectController::class)
                ->name("update")
                ->middleware("can:project.edit");
            Route::patch("/{project}/archive", ArchiveProjectController::class)
                ->name("archive")
                ->middleware("can:project.edit");
            Route::delete("/{project}", DeleteProjectController::class)
                ->name("delete")
                ->middleware("can:project.delete");

            Route::prefix("/{project}/sprint")
                ->name("sprint.")
                ->group(function () {
                    Route::get("/", [
                        ViewProjectController::class,
                        "detailSprint",
                    ])->name("index");
                    Route::post("/", CreateSprintController::class)->name(
                        "create",
                    );
                    Route::put(
                        "/{sprint}",
                        UpdateSprintController::class,
                    )->name("update");
                    Route::patch(
                        "/{sprint}",
                        ChangeStatusSprintController::class,
                    )->name("change-status");
                });

            Route::put("/team/{project}", UpdateTeamProjectController::class)
                ->name("team.update")
                ->middleware("can:project.edit");
            Route::put("/status/{status}", UpdateStatusProjectController::class)
                ->name("status.update")
                ->middleware("can:project.edit");
            Route::delete(
                "/status/{status}",
                DeleteStatusProjectController::class,
            )
                ->name("status.delete")
                ->middleware("can:project.edit");
        });

    Route::prefix("/task")
        ->name("task.")
        ->group(function () {
            Route::get("/", [ViewTaskController::class, "index"])
                ->name("index")
                ->middleware("permission:task.view.all|task.view.own");

            Route::post("/", CreateTaskController::class)
                ->name("create")
                ->middleware("can:task.create");
            Route::patch(
                "/{task}/change-status",
                ChangeStatusTaskController::class,
            )->name("change.status");

            Route::get("/{task}", [ViewTaskController::class, "detail"])
                ->name("detail")
                ->middleware("permission:task.view.all|task.view.own");
            Route::put("/{task}", UpdateTaskController::class)
                ->name("update")
                ->middleware("can:task.edit");
            Route::delete("/{task}", DeleteTaskController::class)
                ->name("delete")
                ->middleware("can:task.delete");

            Route::patch("/{task}", AddToSprintTaskController::class)->name(
                "add-to-sprint",
            );

            Route::post("/sub-task/{task}", CreateSubTaskController::class)
                ->name("sub-task.create")
                ->middleware("can:task.create");
            Route::patch(
                "/sub-task/{subTask}",
                UpdateSubTaskController::class,
            )->name("sub-task.update");
            Route::delete(
                "/sub-task/{subTask}",
                DeleteSubTaskController::class,
            )->name("sub-task.delete");
        });

    Route::prefix("/document")
        ->name("document.")
        ->group(function () {
            Route::get("/", [ViewDocumentController::class, "index"])
                ->name("index")
                ->middleware("permission:document.view.all|document.view.own");
            Route::post("/", CreateDocumentController::class)
                ->name("create")
                ->middleware("can:document.create");
            Route::get("/{document}", DownloadDocumentController::class)
                ->name("download")
                ->middleware("permission:document.view.all|document.view.own");
            Route::delete("/{document}", DeleteDocumentController::class)
                ->name("delete")
                ->middleware("can:document.delete");
        });

    Route::prefix("/activity")
        ->name("activity.")
        ->group(function () {
            Route::get("/", [ViewActivityController::class, "index"])
                ->name("index")
                ->middleware("can:activity.view");
        });
});

require __DIR__ . "/settings.php";
