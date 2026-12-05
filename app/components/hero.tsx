'use client';

import { useRouter } from 'next/navigation';
import Link from 'next/link';

import { motion, type Variants } from 'motion/react';

import { HiArrowDown } from 'react-icons/hi2';
import { HiArrowTopRightOnSquare } from 'react-icons/hi2';

import SpecularButton from '@/components/ui/specular-button';
import Logo from '@/components/ui/logo';
import LetterGlitch from '@/components/ui/letter-glitch';
import { RippleButton } from '@/components/ui/ripple-button';
import AuroraLight from '@/components/ui/aurora-light';
import CodeCard from '@/components/ui/code-card';

import { useIsLargeScreen } from '@/hooks/useIsLargeScreen';
import { useEffect, useState } from 'react';

const buttonVariant: Variants = {
  animate: {
    y: [0, 10],

    transition: {
      y: {
        repeat: Infinity,
        repeatType: 'reverse',
        duration: 0.5,
        delay: 0.5,
        ease: 'easeInOut',
      },
    },
  },
};

// Code Card Content
const appjs = `import express from "express";
import helmet from "helmet";
import cors from "cors";
import morgan from "morgan";

import config from "./config.js";
import indexRouter from "./routes/index.js";
import errorMiddleware from "./middleware/errorMiddleware.js";

const app = express();

app.disable("x-powered-by");

app.use(helmet());

app.use(cors({
  origin: config.clientUrl,
  methods: config.cors.methods,
  credentials: config.cors.credentials,
}));

app.use(morgan(config.env === "production" ? "combined" : "dev"));

app.use(express.json({ limit: "10kb" }));
app.use(express.urlencoded({ extended: true, limit: "10kb" }));

app.use(config.api.prefix, indexRouter);

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

app.use(errorMiddleware);

export default app;`;

const serverjs = `import config from "./config.js";
import app from "./app.js";
import {
  checkDatabaseConnection,
  closeDatabase,
} from "./database.js";

const startServer = async () => {
  const isDatabaseConnected = await checkDatabaseConnection();

  if (!isDatabaseConnected) {
    throw new Error("Unable to connect to the database.");
  }

  const server = app.listen(config.port, () => {
    console.log(\`Server running on port \${config.port}\`);
  });

  let isShuttingDown = false;

  const shutdown = (signal) => {
    if (isShuttingDown) return;

    isShuttingDown = true;

    console.log(\`\\n\${signal} received. Shutting down...\`);

    const forceShutdown = setTimeout(() => {
      console.error("Graceful shutdown timed out.");
      process.exit(1);
    }, config.shutdownTimeout);

    forceShutdown.unref();

    server.close(async (error) => {
      if (error) {
        console.error("HTTP server shutdown failed:", error);
        process.exitCode = 1;
      }

      try {
        await closeDatabase();
        console.log("Database connections closed.");
      } catch (dbError) {
        console.error("Database shutdown failed:", dbError);
        process.exitCode = 1;
      } finally {
        clearTimeout(forceShutdown);
      }
    });

    server.closeIdleConnections?.();
  };

  process.once("SIGTERM", () => shutdown("SIGTERM"));
  process.once("SIGINT", () => shutdown("SIGINT"));
};

startServer().catch(async (error) => {
  console.error("Server startup failed:", error);

    await closeDatabase();
  } catch (dbError) {
    try {
    console.error("Database cleanup failed:", dbError);
  }

  process.exitCode = 1;
});`;

const indexjs = `import { Router } from "express";

const router = Router();

router.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "API is running!",
    timestamp: new Date().toISOString(),
  });
});

router.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Welcome to my API!",
  });
});

export default router;
`;

const configjs = `import "dotenv/config";

const NODE_ENV = process.env.NODE_ENV || "development";

const parseNumber = (value, fallback, name) => {
  const parsed = Number(value ?? fallback);

  if (!Number.isSafeInteger(parsed) || parsed <= 0) {
    throw new Error(\`\${name} must be a positive integer.\`);
  }

  return parsed;
};

const parseBoolean = (value, fallback = false) => {
  if (value === undefined) return fallback;
  if (value === "true") return true;
  if (value === "false") return false;

  throw new Error("Invalid boolean environment variable.");
};

const parseUrl = (value, name, protocols) => {
  try {
    const url = new URL(value);

    if (!protocols.includes(url.protocol)) {
      throw new Error();
    }

    return url.toString().replace(/\/$/, "");
  } catch {
    throw new Error(\`\${name} must be a valid URL.\`);
  }
};

if (!["development", "production", "test"].includes(NODE_ENV)) {
  throw new Error(\`Invalid NODE_ENV: \${NODE_ENV}\`);
}

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error("DATABASE_URL environment variable is required.");
}

const config = Object.freeze({
  env: NODE_ENV,

  port: parseNumber(process.env.PORT, 3000, "PORT"),

  clientUrl: parseUrl(
    process.env.CLIENT_URL || "http://localhost:5173",
    "CLIENT_URL",
    ["http:", "https:"]
  ),

  api: Object.freeze({
    prefix: "/api",
    version: "1.0.0",
  }),

  cors: Object.freeze({
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    credentials: true,
  }),

  database: Object.freeze({
    url: databaseUrl,

    pool: Object.freeze({
      max: parseNumber(process.env.DB_POOL_MAX, 10, "DB_POOL_MAX"),
      idleTimeoutMillis: parseNumber(
        process.env.DB_IDLE_TIMEOUT,
        30000,
        "DB_IDLE_TIMEOUT"
      ),
      connectionTimeoutMillis: parseNumber(
        process.env.DB_CONNECTION_TIMEOUT,
        5000,
        "DB_CONNECTION_TIMEOUT"
      ),
    }),

    ssl: parseBoolean(process.env.DB_SSL, false),

    rejectUnauthorized: parseBoolean(
      process.env.DB_SSL_REJECT_UNAUTHORIZED,
      true
    ),
  }),

  shutdownTimeout: parseNumber(
    process.env.SHUTDOWN_TIMEOUT,
    10000,
    "SHUTDOWN_TIMEOUT"
  ),
});

export default config;`;

const databasejs = `import pg from "pg";
import config from "./config.js";

const { Pool } = pg;

const pool = new Pool({
  connectionString: config.database.url,
  max: config.database.pool.max,
  idleTimeoutMillis: config.database.pool.idleTimeoutMillis,
  connectionTimeoutMillis: config.database.pool.connectionTimeoutMillis,

  ...(config.database.ssl && {
    ssl: {
      rejectUnauthorized: config.database.rejectUnauthorized,
    },
  }),
});

pool.on("error", (error) => {
  console.error("Unexpected PostgreSQL pool error:", error);
});

export const query = (text, params = []) => {
  return pool.query(text, params);
};

export const getClient = () => {
  return pool.connect();
};

export const checkDatabaseConnection = async () => {
  try {
    await pool.query("SELECT 1");
    return true;
  } catch (error) {
    console.error("Database connection check failed:", error);
    return false;
  }
};

export const closeDatabase = async () => {
  await pool.end();
};

export default pool;!`;

// Code Cards
type CodeCardType = {
  id: number;
  rotate: string;
  x: string;
  y: string;
  delay: string;
  filename: string;
  filetype: string;
  code: string;
};

const codeCards: CodeCardType[] = [
  {
    id: 1,
    rotate: '-12deg',
    x: '-3rem',
    y: '2rem',
    delay: '0ms',
    filename: 'src/database.js',
    filetype: 'js',
    code: databasejs,
  },
  {
    id: 2,
    rotate: '-6deg',
    x: '-1.5rem',
    y: '0',
    delay: '150ms',
    filename: 'src/config.js',
    filetype: 'js',
    code: configjs,
  },
  {
    id: 3,
    rotate: '0',
    x: '1rem',
    y: '-1rem',
    delay: '300ms',
    filename: 'src/routes/index.js',
    filetype: 'js',
    code: indexjs,
  },
  {
    id: 4,
    rotate: '8deg',
    x: '2.5rem',
    y: '1rem',
    delay: '450ms',
    filename: 'src/server.js',
    filetype: 'js',
    code: serverjs,
  },
  {
    id: 5,
    rotate: '18deg',
    x: '4rem',
    y: '4rem',
    delay: '600ms',
    filename: 'src/app.js',
    filetype: 'js',
    code: appjs,
  },
];

export default function Hero() {
  const router = useRouter();
  const isLargeScreen = useIsLargeScreen();

  const [selectedCode, setSelectedCode] = useState<CodeCardType | null>(null);

  useEffect(() => {
    if (selectedCode) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [selectedCode])

  return (
    <div
      className="hero relative w-full h-dvh min-h-dvh max-h-dvh flex flew-col items-center justify-center overflow-clip"
      id="hero"
    >
      {/* Background */}
      <div
        className="absolute inset-0 z-10
    bg-[linear-gradient(to_right,#ffffff12_1.5px,transparent_1px),linear-gradient(to_bottom,#ffffff12_1.5px,transparent_1px)]
    bg-size-[48px_48px]
    `mask-[radial-gradient(ellipse_at_center,black_20%,transparent_80%)]"
      />

      <AuroraLight />

      {selectedCode && (
        <div className="fixed inset-0 z-70 flex items-center justify-center">
          {/* Backdrop */}
          <div className="fixed inset-0 bg-black/70 backdrop-blur-sm" />

          {/* Selected CodeCard */}
          <div className="fixed inset-0 bg-background overflow-auto z-10">
            <CodeCard
              filename={selectedCode.filename}
              filetype={selectedCode.filetype}
              code={selectedCode.code}
              exitFullScreen
              extFullScreenAction={() => setSelectedCode(null)}
            />
          </div>
        </div>
      )}

      {/* Content */}
      <div className="absolute top-0 left-0 pt-8 md:pt-10 px-5 sm:px-10 flex flex-col items-center justify-center gap-5 z-20 bg-[linear-gradient(180deg,oklch(0.400_0.235_307.9)_0%,oklch(0.627_0.275_308.9/0)_100%)] w-full">
        <div className="flex flex-row space-y-5">
          <div className="flex flex-col justify-center items-center">
            <div className="w-5 h-5 rounded-full bg-primary-accent" />
            <div className="w-1 h-40 bg-[linear-gradient(180deg,oklch(0.627_0.265_303.9)_0%,oklch(0.627_0.265_303.9/0)_100%)]" />
          </div>

          <div className="px-5 space-y-2">
            <h1 className="flex place-items-center font-semibold text-xl! mt-8">
              Hi, I&apos;m&nbsp;
            </h1>
            <motion.div
              className="relative flex place-items-center h-24 md:h-26 lg:h-28 w-full shadow-xl rounded-[40px] shadow-green-500/50 hover-scale"
              drag
              dragConstraints={{
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
              }}
            >
              <LetterGlitch className="rounded-[40px]" />

              <span className="absolute inset-0 flex items-center justify-center z-10">
                <Logo className="text-6xl md:text-7xl l-:text-8xl" />
              </span>
            </motion.div>

            <p className="text-[#efd9ff] font-medium font-pixel! text-8 lg:text-[18px] sm:text-[16px] mt-5">
              A self-taught full-stack developer that creates 3D visuals,
              stunning user interfaces and production-ready web applications.
            </p>
          </div>
        </div>

        {/* Buttons */}
        <div
          className="z-20 flex flex-row items-center justify-center gap-5 md:gap-20 mt-8"
          data-aos="fade-up"
        >
          {isLargeScreen ? (
            <>
              <SpecularButton
                size="lg"
                radius={20}
                tint="#FD5E53"
                tintOpacity={1}
                blur={0}
                textColor="#f5f5f5"
                lineColor="#FD6E64"
                baseColor="#ffffff"
                intensity={1}
                shineSize={35}
                shineFade={35}
                thickness={3}
                speed={0.4}
                followMouse
                proximity={300}
                autoAnimate={false}
                onClick={() => {
                  window.open(
                    'https://github.com/DawnFallz',
                    '_blank',
                    'noopener,noreferrer',
                  );
                }}
                className="text-xl mx-3 p-8 px-24 shadow-lg shadow-[#FD5E53] hover-scale"
              >
                GitHub Profile
                <HiArrowTopRightOnSquare className="inline-block w-6 h-6 ml-2 mb-1" />
              </SpecularButton>

              <SpecularButton
                size="lg"
                radius={20}
                tint="#ffffff"
                tintOpacity={0.08}
                blur={0.5}
                textColor="#f5f5f5"
                lineColor="#A855F7"
                baseColor="#A855F7"
                intensity={1}
                shineSize={35}
                shineFade={35}
                thickness={2}
                speed={0.4}
                followMouse
                proximity={250}
                autoAnimate={false}
                onClick={() => router.push('/#contact')}
                className="text-xl mx-3 p-9 px-25 shadow-lg shadow-shadow hover-scale"
              >
                Let&apos;s talk
              </SpecularButton>
            </>
          ) : (
            <>
              <RippleButton
                className="text-xl mx-3 p-4 md:p-8 md:px-24 rounded-xl border border-[#FD5E53] bg-[#FD5E53] shadow-lg shadow-[#FD5E53] hover-scale"
                size="lg"
                rippleColor="#FD5E53"
                onClick={() => {
                  window.open(
                    'https://github.com/DawnFallz',
                    '_blank',
                    'noopener,noreferrer',
                  );
                }}
              >
                My GitHub
                <HiArrowTopRightOnSquare className="inline-block w-6 h-6 ml-2 mb-1" />
              </RippleButton>

              <RippleButton
                className="text-xl mx-3 p-4 md:p-8 md:px-24 rounded-xl border border-primary-accent shadow-lg shadow-shadow hover-scale"
                size="lg"
                rippleColor="#A855F7"
                onClick={() => router.push('/#contact')}
              >
                Let&apos;s talk
              </RippleButton>
            </>
          )}
        </div>
      </div>

      {/* TODO: Make a 3 card with code blocks */}
      <div className="absolute -bottom-28 md:-bottom-50 grid place-items-center isolate z-10">
        <div
          className="w-100 h-100 lg:w-120 lg:h-120 xl:w-150 xl:h-150 bg-[#FD5E53] rounded-full shadow-[0_0_60px_15px_rgba(37,99,235,0.6)] blur-2xl opacity-75 col-start-1 row-start-1"
          data-aos="fade-in"
        />

        {codeCards.map((codeCard, index) => (
          <div
            key={codeCard.id}
            className="card aspect-square min-h-3xs min-w-3xs max-h-3xs max-w-3xs lg:min-h-xs lg:min-w-xs lg:max-h-xs lg:max-w-xs xl:min-h-md xl:min-w-md xl:max-h-md xl:max-w-md text-[1px] border border-border bg-background shadow-lg shadow-shadow overflow-auto col-start-1 row-start-1 transition-transform animate-card-float-in hover:border-3! hover:border-primary-accent! hover:-translate-y-5"
            style={
              {
                zIndex: index + 1,
                '--to-x': codeCard.x,
                '--to-y': codeCard.y,
                '--to-rotate': codeCard.rotate,
                animationDelay: codeCard.delay,
              } as React.CSSProperties
            }
            onClick={() => setSelectedCode(codeCard)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setSelectedCode(codeCard);
              }
            }}
          >
            <CodeCard
              filename={codeCard.filename}
              filetype={codeCard.filetype}
              code={codeCard.code}
            />
          </div>
        ))}
      </div>

      <Link href="#about" className="absolute bottom-5 z-20">
        <motion.button
          type="button"
          className="bg-linear-to-r from-indigo-500 via-purple-500 to-pink-500 p-3 rounded-full"
          variants={buttonVariant}
          animate="animate"
        >
          <HiArrowDown className="w-6 h-6" />
        </motion.button>
      </Link>
    </div>
  );
}
