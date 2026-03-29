import { useState, useEffect, useCallback } from 'react';
import { ethers } from 'ethers';
import {
  Plus,
  Send,
  Wallet,
  RefreshCw,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  Activity
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import CounterABI from './contracts/CounterABI.json';

declare global {
  interface Window {
    ethereum: any;
  }
}

// Configuration for KiiChain Oro Testnet
const KIICHAIN_RPC = "https://json-rpc.uno.sentry.testnet.v3.kiivalidator.com/";
const CHAIN_ID = 1336;
const EXPLORER_URL = "https://explorer.testnet.v3.kiivalidator.com/"; // Placeholder if exists

// Replace with your deployed contract address
const CONTRACT_ADDRESS = "0xb59b2C4efDAe4a9d9eb497E435cF25b65001D224";

function App() {
  const [contract, setContract] = useState<ethers.Contract | null>(null);
  const [account, setAccount] = useState<string>("");
  const [count, setCount] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [inputValue, setInputValue] = useState<string>("");
  const [error, setError] = useState<string>("");

  const init = useCallback(async (autoConnect = false) => {
    if (typeof window.ethereum !== 'undefined') {
      try {
        // Just checking if we can connect
        if (autoConnect) {
          const accounts = await window.ethereum.request({ method: 'eth_accounts' });
          if (accounts.length > 0) {
            connectWallet();
          }
        }
      } catch (err) {
        console.error("Initialization error:", err);
      }
    } else {
      setError("Please install MetaMask to use this DApp");
    }
  }, []);

  useEffect(() => {
    init(true);
  }, [init]);

  const connectWallet = async () => {
    if (!window.ethereum) return;
    setIsLoading(true);
    setError("");
    try {
      const _provider = new ethers.BrowserProvider(window.ethereum as any);

      // Request network switch/add KiiChain
      await window.ethereum.request({
        method: 'wallet_addEthereumChain',
        params: [{
          chainId: `0x${CHAIN_ID.toString(16)}`,
          chainName: "KiiChain Oro Testnet",
          nativeCurrency: { name: "KII", symbol: "KII", decimals: 18 },
          rpcUrls: [KIICHAIN_RPC],
          blockExplorerUrls: [EXPLORER_URL]
        }]
      });

      const _signer = await _provider.getSigner();
      const address = await _signer.getAddress();

      setAccount(address);

      if (CONTRACT_ADDRESS) {
        const _contract = new ethers.Contract(CONTRACT_ADDRESS, CounterABI, _signer);
        setContract(_contract);
        fetchCount(_contract);
      }
    } catch (err: any) {
      setError(err.message || "Failed to connect wallet");
    } finally {
      setIsLoading(false);
    }
  };

  const fetchCount = async (_contract: ethers.Contract | null) => {
    const c = _contract || contract;
    if (!c) return;
    try {
      const val = await c.getCounter();
      setCount(Number(val));
    } catch (err) {
      console.error("Fetch error:", err);
      setError("Error fetching counter. Is the contract address correct?");
    }
  };

  const handleIncrement = async () => {
    if (!contract) return;
    setIsLoading(true);
    setError("");
    try {
      const tx = await contract.increment();
      await tx.wait();
      await fetchCount(null);
    } catch (err: any) {
      setError(err.reason || err.message || "Transaction failed");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSetNumber = async () => {
    if (!contract || !inputValue) return;
    setIsLoading(true);
    setError("");
    try {
      const val = BigInt(inputValue);
      const tx = await contract.setNumber(val);
      await tx.wait();
      await fetchCount(null);
      setInputValue("");
    } catch (err: any) {
      setError(err.reason || err.message || "Transaction failed");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="app-container">
      <div className="mesh-bg" />

      <header className="header">
        <div className="logo">
          <Activity size={24} />
          <span>KIICHAIN</span>
        </div>

        {account ? (
          <div className="status-badge status-online">
            <CheckCircle2 size={14} />
            {account.slice(0, 6)}...{account.slice(-4)}
          </div>
        ) : (
          <button
            className="btn btn-primary"
            onClick={connectWallet}
            disabled={isLoading}
          >
            <Wallet size={18} />
            Connect Wallet
          </button>
        )}
      </header>

      <main className="glass-card floating">
        <div className="label">Current Counter</div>

        <AnimatePresence mode="wait">
          <motion.div
            key={count ?? 'loading'}
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: -10 }}
            className="counter-display"
          >
            {count !== null ? count : "--"}
          </motion.div>
        </AnimatePresence>

        <div className="status-badge" style={{ backgroundColor: 'rgba(255,255,255,0.05)', color: 'var(--text-secondary)' }}>
          Network: KiiChain Oro
        </div>

        {error && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="status-badge status-offline"
            style={{ marginTop: '1rem', width: '100%', justifyContent: 'center' }}
          >
            <AlertCircle size={14} />
            {error.slice(0, 40)}{error.length > 40 ? "..." : ""}
          </motion.div>
        )}

        <div className="controls">
          <button
            className="btn btn-primary"
            onClick={handleIncrement}
            disabled={isLoading || !contract}
          >
            {isLoading ? <RefreshCw className="animate-spin" size={18} /> : <Plus size={18} />}
            Increment +1
          </button>

          <div className="input-container">
            <input
              type="number"
              placeholder="Set new value..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              disabled={isLoading || !contract}
            />
            <button
              className="btn btn-outline"
              onClick={handleSetNumber}
              disabled={isLoading || !contract || !inputValue}
            >
              <Send size={18} />
            </button>
          </div>
        </div>

        {!CONTRACT_ADDRESS && account && (
          <p style={{ marginTop: '1.5rem', fontSize: '0.8rem', opacity: 0.6 }}>
            ⚠️ Set <code>CONTRACT_ADDRESS</code> in <code>App.tsx</code> to interact.
          </p>
        )}
      </main>

      <footer className="footer">
        <p>Built for KiiChain Developer Tools Demo</p>
        <p style={{ marginTop: '0.5rem' }}>
          <a href={EXPLORER_URL} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent)', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
            Explorer <ExternalLink size={12} />
          </a>
        </p>
      </footer>
    </div>
  );
}

export default App;
