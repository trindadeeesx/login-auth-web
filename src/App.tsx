import { AlertCircle, CheckCircle } from "lucide-react";
import React, { useEffect, useState } from "react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const API_URL = "http://localhost:3333";

export default function AuthApp() {
	const [page, setPage] = useState("login"); // 'login', 'register', 'me'
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState("");
	const [success, setSuccess] = useState("");
	const [user, setUser] = useState(null);

	const [loginData, setLoginData] = useState({
		email: "",
		password: "",
	});

	const [registerData, setRegisterData] = useState({
		name: "",
		email: "",
		password: "",
	});

	// Verificar se já tem token ao carregar a página
	useEffect(() => {
		const checkAuth = async () => {
			const token = localStorage.getItem("token");
			if (token) {
				try {
					const response = await fetch(`${API_URL}/me`, {
						headers: {
							Authorization: `Bearer ${token}`,
						},
					});

					if (response.ok) {
						const userData = await response.json();
						setUser(userData);
						setPage("me");
					} else {
						// Token inválido ou expirado
						localStorage.removeItem("token");
					}
				} catch (err) {
					console.error("Auth check failed:", err);
					localStorage.removeItem("token");
				}
			}
		};

		checkAuth();
	}, []);

	const handleLogin = async () => {
		setLoading(true);
		setError("");
		setSuccess("");

		try {
			const response = await fetch(`${API_URL}/auth/login`, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify(loginData),
			});

			if (!response.ok) {
				throw new Error("Login failed");
			}

			const data = await response.json();

			// Armazenar o token
			localStorage.setItem("token", data.token);

			// Buscar dados do usuário
			const userResponse = await fetch(`${API_URL}/me`, {
				headers: {
					Authorization: `Bearer ${data.token}`,
				},
			});

			if (userResponse.ok) {
				const userData = await userResponse.json();
				setUser(userData);
				setSuccess("Login successful!");
				setTimeout(() => setPage("me"), 500);
			}
		} catch (err) {
			setError("Login failed. Please check your credentials.");
			console.error("Login error:", err);
		} finally {
			setLoading(false);
		}
	};

	const handleRegister = async () => {
		setLoading(true);
		setError("");
		setSuccess("");

		try {
			const response = await fetch(`${API_URL}/auth/register`, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify(registerData),
			});

			if (!response.ok) {
				throw new Error("Registration failed");
			}

			const data = await response.json();

			// Armazenar o token
			localStorage.setItem("token", data.token);

			// Buscar dados do usuário
			const userResponse = await fetch(`${API_URL}/me`, {
				headers: {
					Authorization: `Bearer ${data.token}`,
				},
			});

			if (userResponse.ok) {
				const userData = await userResponse.json();
				setUser(userData);
				setSuccess("Account created successfully!");
				setTimeout(() => setPage("me"), 500);
			}
		} catch (err) {
			setError("Registration failed. Please try again.");
			console.error("Registration error:", err);
		} finally {
			setLoading(false);
		}
	};

	const handleLogout = () => {
		localStorage.removeItem("token");
		setUser(null);
		setLoginData({ email: "", password: "" });
		setRegisterData({ name: "", email: "", password: "" });
		setPage("login");
		setError("");
		setSuccess("");
	};

	return (
		<div className="min-h-screen bg-slate-50 flex flex-col">
			<header className="bg-white border-b border-slate-200 px-6 py-4">
				<div className="max-w-6xl mx-auto flex items-center justify-between">
					<h1 className="text-xl font-bold text-slate-900">
						<a href="github.com/trindadeeesx/login-auth-api">
							login-auth-api integration
						</a>
					</h1>
					{user && (
						<Button variant="outline" size="sm" onClick={handleLogout}>
							Logout
						</Button>
					)}
				</div>
			</header>

			<main className="flex-1 flex items-center justify-center p-6">
				<div className="w-full max-w-md">
					{page === "login" && (
						<Card className="border-none">
							<CardHeader>
								<CardTitle>Sign in</CardTitle>
								<CardDescription>
									Enter your credentials to access your account
								</CardDescription>
							</CardHeader>
							<CardContent className="space-y-4">
								{error && (
									<Alert variant="destructive">
										<AlertCircle className="h-4 w-4" />
										<AlertDescription>{error}</AlertDescription>
									</Alert>
								)}

								<div className="space-y-2">
									<Label htmlFor="login-email">Email</Label>
									<Input
										id="login-email"
										type="email"
										placeholder="john@doe.com"
										value={loginData.email}
										onChange={(e) =>
											setLoginData({ ...loginData, email: e.target.value })
										}
										onKeyDown={(e) => e.key === "Enter" && handleLogin()}
										className="border-slate-50 focus:border-slate-950 focus-visible:ring-0"
									/>
								</div>

								<div className="space-y-2">
									<Label htmlFor="login-password">Password</Label>
									<Input
										id="login-password"
										type="password"
										placeholder="••••••••"
										value={loginData.password}
										onChange={(e) =>
											setLoginData({ ...loginData, password: e.target.value })
										}
										onKeyDown={(e) => e.key === "Enter" && handleLogin()}
										className="border-slate-50 focus:border-slate-950 focus-visible:ring-0"
									/>
								</div>

								<Button
									className="w-full bg-slate-800 text-amber-50"
									onClick={handleLogin}
									disabled={loading}
								>
									{loading ? "Signing in..." : "Sign in"}
								</Button>

								<div className="text-center text-sm text-slate-600">
									Don't have an account?{" "}
									<button
										type="button"
										onClick={() => setPage("register")}
										className="text-blue-600 hover:underline font-medium"
									>
										Sign up
									</button>
								</div>
							</CardContent>
						</Card>
					)}

					{page === "register" && (
						<Card className="border-none">
							<CardHeader>
								<CardTitle>Create account</CardTitle>
								<CardDescription>
									Fill in the details below to create your account
								</CardDescription>
							</CardHeader>
							<CardContent className="space-y-4">
								{error && (
									<Alert variant="destructive">
										<AlertCircle className="h-4 w-4" />
										<AlertDescription>{error}</AlertDescription>
									</Alert>
								)}

								<div className="space-y-2">
									<Label htmlFor="register-name">Name</Label>
									<Input
										id="register-name"
										type="text"
										placeholder="John Doe"
										value={registerData.name}
										onChange={(e) =>
											setRegisterData({ ...registerData, name: e.target.value })
										}
										className="border-slate-50 focus:border-slate-950 focus-visible:ring-0"
									/>
								</div>

								<div className="space-y-2">
									<Label htmlFor="register-email">Email</Label>
									<Input
										id="register-email"
										type="email"
										placeholder="you@example.com"
										value={registerData.email}
										onChange={(e) =>
											setRegisterData({
												...registerData,
												email: e.target.value,
											})
										}
										className="border-slate-50 focus:border-slate-950 focus-visible:ring-0"
									/>
								</div>

								<div className="space-y-2">
									<Label htmlFor="register-password">Password</Label>
									<Input
										id="register-password"
										type="password"
										placeholder="••••••••"
										value={registerData.password}
										onChange={(e) =>
											setRegisterData({
												...registerData,
												password: e.target.value,
											})
										}
										className="border-slate-50 focus:border-slate-950 focus-visible:ring-0"
									/>
								</div>

								<Button
									className="w-full bg-slate-800 text-amber-50"
									onClick={handleRegister}
									disabled={loading}
								>
									{loading ? "Creating account..." : "Create account"}
								</Button>

								<div className="text-center text-sm text-slate-600">
									Already have an account?{" "}
									<button
										type="button"
										onClick={() => setPage("login")}
										className="text-blue-600 hover:underline font-medium"
									>
										Sign in
									</button>
								</div>
							</CardContent>
						</Card>
					)}

					{page === "me" && user && (
						<Card>
							<CardHeader>
								<CardTitle>Welcome back!</CardTitle>
								<CardDescription>
									Your authentication is working correctly
								</CardDescription>
							</CardHeader>
							<CardContent className="space-y-4">
								{success && (
									<Alert className="bg-green-50 border-green-200">
										<CheckCircle className="h-4 w-4 text-green-600" />
										<AlertDescription className="text-green-800">
											{success}
										</AlertDescription>
									</Alert>
								)}

								<div className="bg-slate-100 rounded-lg p-4 space-y-2">
									<div className="text-sm text-slate-600">Name</div>
									<div className="font-medium">{user.name}</div>
								</div>

								<div className="bg-slate-100 rounded-lg p-4 space-y-2">
									<div className="text-sm text-slate-600">Email</div>
									<div className="font-medium">{user.email}</div>
								</div>

								<div className="pt-2 text-sm text-slate-600 text-center">
									You are now logged in! This page simulates the{" "}
									<code className="bg-slate-200 px-2 py-1 rounded">/me</code>{" "}
									route.
								</div>
							</CardContent>
						</Card>
					)}
				</div>
			</main>

			<footer className="bg-white border-t border-slate-200 px-6 py-4">
				<div className="max-w-6xl mx-auto text-center text-sm text-slate-600">
					Simple authorization test interface
				</div>
			</footer>
		</div>
	);
}
