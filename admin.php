<?php
require_once __DIR__ . '/config/config.php';

// Only administrators can access this page.
require_admin();

$pdo = getDBConnection();

$users = $pdo->query("
    SELECT id, full_name, email, role, created_at
    FROM users
    ORDER BY created_at DESC
")->fetchAll(PDO::FETCH_ASSOC);

$posts = $pdo->query("
    SELECT p.id, p.title, p.location, p.created_at,
           p.user_id, u.full_name AS author_name
    FROM posts p
    JOIN users u ON u.id = p.user_id
    ORDER BY p.created_at DESC
")->fetchAll(PDO::FETCH_ASSOC);

$page_title = 'Administration';
require_once __DIR__ . '/includes/header.php';
?>

<main class="container">

    <section class="page-head">
        <h1>Administration</h1>
        <p class="muted">
            Manage LocalConnect accounts and moderate collaboration posts.
        </p>
    </section>

    <?php foreach (get_flashes() as $notice): ?>
        <div class="card card-pad" role="status">
            <p><?= e($notice['msg']) ?></p>
        </div>
    <?php endforeach; ?>

    <!-- USER MANAGEMENT -->
    <section class="card card-pad mb-3">
        <h2>User Management</h2>

        <p>
            Change account roles or remove accounts.
            You cannot modify your own administrator account.
        </p>

        <div class="table-responsive">
            <table>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Role</th>
                        <th>Created</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                <?php foreach ($users as $account): ?>
                    <tr>
                        <td><?= e($account['full_name']) ?></td>
                        <td><?= e($account['email']) ?></td>
                        <td><?= e(ucfirst($account['role'])) ?></td>
                        <td><?= e($account['created_at']) ?></td>

                        <td>
                        <?php if ((int)$account['id'] !== (int)current_user()['id']): ?>

                            <form method="POST"
                                  action="/admin-user-action.php"
                                  class="inline-form">

                                <?= csrf_field() ?>

                                <input type="hidden"
                                       name="user_id"
                                       value="<?= (int)$account['id'] ?>">

                                <input type="hidden"
                                       name="action"
                                       value="<?= $account['role'] === 'admin' ? 'demote' : 'promote' ?>">

                                <button class="btn" type="submit">
                                    <?= $account['role'] === 'admin'
                                        ? 'Make regular user'
                                        : 'Make administrator' ?>
                                </button>
                            </form>

                            <form method="POST"
                                  action="/admin-user-action.php"
                                  class="inline-form"
                                  onsubmit="return confirm('Delete this account and its associated content?');">

                                <?= csrf_field() ?>

                                <input type="hidden"
                                       name="user_id"
                                       value="<?= (int)$account['id'] ?>">

                                <input type="hidden"
                                       name="action"
                                       value="delete">

                                <button class="btn btn-danger" type="submit">
                                    Delete user
                                </button>
                            </form>

                        <?php else: ?>
                            <span class="muted">Current account</span>
                        <?php endif; ?>
                        </td>
                    </tr>
                <?php endforeach; ?>
                </tbody>
            </table>
        </div>
    </section>

    <!-- POST MODERATION -->
    <section class="card card-pad">
        <h2>Post Moderation</h2>

        <div class="table-responsive">
            <table>
                <thead>
                    <tr>
                        <th>Post</th>
                        <th>Author</th>
                        <th>Location</th>
                        <th>Created</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                <?php foreach ($posts as $post): ?>
                    <tr>
                        <td><?= e($post['title']) ?></td>
                        <td><?= e($post['author_name']) ?></td>
                        <td><?= e($post['location']) ?></td>
                        <td><?= e($post['created_at']) ?></td>

                        <td>
                            <form method="POST"
                                  action="/post-delete.php"
                                  onsubmit="return confirm('Delete this collaboration post?');">

                                <?= csrf_field() ?>

                                <input type="hidden"
                                       name="post_id"
                                       value="<?= (int)$post['id'] ?>">

                                <button class="btn btn-danger" type="submit">
                                    Delete post
                                </button>
                            </form>
                        </td>
                    </tr>
                <?php endforeach; ?>

                <?php if (!$posts): ?>
                    <tr>
                        <td colspan="5">No collaboration posts found.</td>
                    </tr>
                <?php endif; ?>
                </tbody>
            </table>
        </div>
    </section>

</main>

<?php require_once __DIR__ . '/includes/footer.php'; ?>
