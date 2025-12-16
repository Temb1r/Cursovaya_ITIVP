use Illuminate\Auth\AuthenticationException;
use Symfony\Component\HttpFoundation\Response;

public function register(): void
{
    $this->renderable(function (AuthenticationException $e, $request) {
        if ($request->expectsJson() || $request->is('api/*')) {
            return response()->json(['error' => 'Unauthenticated.'], 401);
        }
    });

    // Остальные renderable...
}